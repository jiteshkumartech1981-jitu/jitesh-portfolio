package com.jitesh.portfolio.service;

import com.jitesh.portfolio.dto.ContactRequest;
import com.jitesh.portfolio.entity.ContactMessage;
import com.jitesh.portfolio.exception.BadRequestException;
import com.jitesh.portfolio.repository.ContactMessageRepository;
import com.jitesh.portfolio.util.SlugUtil;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.ArrayDeque;
import java.util.Deque;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class ContactService {

    private static final Logger log = LoggerFactory.getLogger(ContactService.class);
    private static final int MAX_REQUESTS_PER_WINDOW = 5;
    private static final long WINDOW_SECONDS = 900L; // 15 minutes

    private final ContactMessageRepository contactMessageRepository;
    private final ObjectProvider<JavaMailSender> mailSenderProvider;
    private final String notificationEmail;
    private final boolean mailEnabled;
    private final Map<String, Deque<Instant>> rateLimitBuckets = new ConcurrentHashMap<>();

    public ContactService(
            ContactMessageRepository contactMessageRepository,
            ObjectProvider<JavaMailSender> mailSenderProvider,
            @Value("${app.contact.notification-email:}") String notificationEmail,
            @Value("${app.contact.mail-enabled:false}") boolean mailEnabled
    ) {
        this.contactMessageRepository = contactMessageRepository;
        this.mailSenderProvider = mailSenderProvider;
        this.notificationEmail = notificationEmail;
        this.mailEnabled = mailEnabled;
    }

    @Transactional
    public ContactMessage submitContact(ContactRequest request, String clientIp) {
        // Honeypot check: bots often fill hidden fields
        if (request.website() != null && !request.website().isBlank()) {
            throw new BadRequestException("Submission rejected by spam filter.");
        }

        enforceRateLimit(clientIp == null ? "unknown" : clientIp);

        ContactMessage entity = new ContactMessage();
        entity.setSenderName(SlugUtil.sanitizePlainText(request.name()));
        entity.setSenderEmail(request.email().trim());
        entity.setSubject(SlugUtil.sanitizePlainText(request.subject()));
        entity.setMessage(SlugUtil.sanitizePlainText(request.message()));
        entity.setServiceInterest(
                request.serviceInterest() == null || request.serviceInterest().isBlank()
                        ? null
                        : SlugUtil.sanitizePlainText(request.serviceInterest())
        );
        entity.setStatus(ContactMessage.MessageStatus.NEW);

        ContactMessage saved = contactMessageRepository.save(entity);
        sendNotificationIfConfigured(saved);
        return saved;
    }

    private void enforceRateLimit(String key) {
        Instant now = Instant.now();
        Instant cutoff = now.minusSeconds(WINDOW_SECONDS);
        Deque<Instant> timestamps = rateLimitBuckets.computeIfAbsent(key, ignored -> new ArrayDeque<>());
        synchronized (timestamps) {
            while (!timestamps.isEmpty() && timestamps.peekFirst().isBefore(cutoff)) {
                timestamps.pollFirst();
            }
            if (timestamps.size() >= MAX_REQUESTS_PER_WINDOW) {
                throw new BadRequestException("Too many contact requests. Please wait a few minutes before sending another message.");
            }
            timestamps.addLast(now);
        }
    }

    private void sendNotificationIfConfigured(ContactMessage msg) {
        if (!mailEnabled || notificationEmail == null || notificationEmail.isBlank()) {
            return;
        }
        JavaMailSender mailSender = mailSenderProvider.getIfAvailable();
        if (mailSender == null) {
            log.warn("Contact email notification is enabled, but JavaMailSender bean is unavailable.");
            return;
        }
        try {
            SimpleMailMessage mail = new SimpleMailMessage();
            mail.setTo(notificationEmail);
            mail.setReplyTo(msg.getSenderEmail());
            mail.setSubject("[Portfolio Contact] " + msg.getSubject());
            mail.setText("New message from " + msg.getSenderName() + " <" + msg.getSenderEmail() + ">\n"
                    + (msg.getServiceInterest() != null ? "Service Interest: " + msg.getServiceInterest() + "\n" : "")
                    + "\n" + msg.getMessage());
            mailSender.send(mail);
        } catch (Exception ex) {
            // Do not fail saving the message if SMTP temporarily fails
            log.error("Failed to send contact notification email: {}", ex.getMessage());
        }
    }
}
