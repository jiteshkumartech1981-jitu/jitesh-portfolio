package com.jitesh.portfolio.service;

import com.jitesh.portfolio.exception.BadRequestException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.Locale;
import java.util.Map;
import java.util.Set;
import java.util.UUID;

@Service
public class FileStorageService {

    private static final Set<String> ALLOWED_FOLDERS = Set.of("profile", "projects", "certificates", "resume", "blog");
    private static final Map<String, Set<String>> ALLOWED_MIME_BY_EXT = Map.of(
            "png", Set.of("image/png"),
            "jpg", Set.of("image/jpeg"),
            "jpeg", Set.of("image/jpeg"),
            "webp", Set.of("image/webp"),
            "pdf", Set.of("application/pdf")
    );

    private final Path uploadRoot;
    private final String publicBaseUrl;

    public FileStorageService(
            @Value("${app.upload.dir:./uploads}") String uploadDir,
            @Value("${app.upload.public-base-url:http://localhost:8080}") String publicBaseUrl
    ) {
        this.uploadRoot = Paths.get(uploadDir).toAbsolutePath().normalize();
        this.publicBaseUrl = publicBaseUrl.endsWith("/")
                ? publicBaseUrl.substring(0, publicBaseUrl.length() - 1)
                : publicBaseUrl;
    }

    public String store(MultipartFile file, String folder, boolean pdfOnly) {
        if (file == null || file.isEmpty()) {
            throw new BadRequestException("Please select a non-empty file to upload.");
        }
        String safeFolder = folder == null ? "" : folder.trim().toLowerCase(Locale.ROOT);
        if (!ALLOWED_FOLDERS.contains(safeFolder)) {
            throw new BadRequestException("Unsupported upload category.");
        }

        String originalName = file.getOriginalFilename() == null ? "" : file.getOriginalFilename();
        String extension = extractExtension(originalName);
        if (!ALLOWED_MIME_BY_EXT.containsKey(extension)) {
            throw new BadRequestException("Unsupported file type. Allowed formats: PNG, JPG, JPEG, WEBP, PDF.");
        }
        if (pdfOnly && !"pdf".equals(extension)) {
            throw new BadRequestException("Only PDF files are allowed for resume uploads.");
        }

        String contentType = file.getContentType() == null ? "" : file.getContentType().toLowerCase(Locale.ROOT);
        if (!ALLOWED_MIME_BY_EXT.get(extension).contains(contentType)) {
            throw new BadRequestException("File MIME type does not match its extension.");
        }

        try {
            Path targetDir = uploadRoot.resolve(safeFolder).normalize();
            if (!targetDir.startsWith(uploadRoot)) {
                throw new BadRequestException("Invalid upload path.");
            }
            Files.createDirectories(targetDir);

            String storedFilename = UUID.randomUUID() + "." + extension;
            Path targetFile = targetDir.resolve(storedFilename).normalize();
            if (!targetFile.startsWith(targetDir)) {
                throw new BadRequestException("Invalid target filename.");
            }

            try (InputStream in = file.getInputStream()) {
                Files.copy(in, targetFile, StandardCopyOption.REPLACE_EXISTING);
            }
            return publicBaseUrl + "/uploads/" + safeFolder + "/" + storedFilename;
        } catch (IOException ex) {
            throw new BadRequestException("Could not store uploaded file.");
        }
    }

    private String extractExtension(String filename) {
        int dot = filename.lastIndexOf('.');
        if (dot < 0 || dot == filename.length() - 1) {
            return "";
        }
        return filename.substring(dot + 1).toLowerCase(Locale.ROOT);
    }
}
