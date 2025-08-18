package com.TE_SpringBoot.MediMarketTE.service.fornisseur;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.*;
import java.text.Normalizer;
import java.util.UUID;

@Service
public class FileStorageService {

    @Value("${file.storage.vendor}")
    private String vendorRoot; // "uploads/vendor"

    public String save(MultipartFile f) {
        if (f == null || f.isEmpty()) return null;

        try {
            // 1) S'assurer que le dossier existe
            Path root = Paths.get(vendorRoot).toAbsolutePath().normalize();
            Files.createDirectories(root);

            // 2) Nettoyer le nom du fichier (accents, espaces, caractères spéciaux)
            String original = StringUtils.cleanPath(f.getOriginalFilename() == null ? "file" : f.getOriginalFilename());
            String sanitized = removeAccents(original).replaceAll("[^a-zA-Z0-9._-]", "_");

            // 3) Préfixer par un UUID pour éviter les collisions
            String filename = UUID.randomUUID() + "_" + sanitized;

            // 4) Sauvegarder
            Path target = root.resolve(filename);
            Files.copy(f.getInputStream(), target, StandardCopyOption.REPLACE_EXISTING);

            // 5) Retourner l’URL publique (servie par StaticResourceConfig)
            return "/static/vendor/" + filename;
        } catch (IOException e) {
            throw new RuntimeException("Erreur d'enregistrement du fichier", e);
        }
    }

    /** Supprime les accents (é -> e, à -> a, …) pour obtenir un nom de fichier safe */
    private static String removeAccents(String input) {
        if (input == null) return null;
        String normalized = Normalizer.normalize(input, Normalizer.Form.NFD);
        return normalized.replaceAll("\\p{InCombiningDiacriticalMarks}+", "");
    }
}