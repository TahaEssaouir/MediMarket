package com.TE_SpringBoot.MediMarketTE.service.Impl;

import com.TE_SpringBoot.MediMarketTE.dao.entities.Categorie;
import com.TE_SpringBoot.MediMarketTE.dao.entities.Produit;
import com.TE_SpringBoot.MediMarketTE.dao.entities.User;
import com.TE_SpringBoot.MediMarketTE.dao.repository.CategorieRepository;
import com.TE_SpringBoot.MediMarketTE.dao.repository.ProduitRepository;
import com.TE_SpringBoot.MediMarketTE.dao.repository.UserRepository;
import com.TE_SpringBoot.MediMarketTE.dto.ProduitDTO;
import com.TE_SpringBoot.MediMarketTE.dto.auth.Response;
import com.TE_SpringBoot.MediMarketTE.dto.mapper.Mapper;
import com.TE_SpringBoot.MediMarketTE.exceptions.OurExeption;
import com.TE_SpringBoot.MediMarketTE.service.interfaces.IProduitService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;
import org.apache.commons.io.FilenameUtils;
import java.io.IOException;
import java.math.BigDecimal;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;

@Service
public class ProduitService implements IProduitService {

    @Autowired
    private ProduitRepository produitRepository;
    @Autowired
    private CategorieRepository categorieRepository;
    @Autowired
     private UserRepository userRepository;

    private static final String UPLOAD_DIR = System.getProperty("user.dir").replace("\\", "/") + "/uploads/images/produit";
    private static final String imageUrl = "http://localhost:9099/api/produits/upload/image";

    @Override
    public Response saveProduit(Long categorieId, Long userId, String name, String description, Integer quantite, BigDecimal prix, MultipartFile icon) {
          Response response = new Response();

        try {
            ensureUploadDirectoryExists();
            Categorie categorie = categorieRepository.findById(categorieId).orElseThrow(()-> new OurExeption("Categorie not found"));
            User user = userRepository.findById(userId).orElseThrow(()-> new OurExeption("User not found"));

            Produit produit = new Produit();
            produit.setName(name);
            produit.setDescription(description);
            produit.setQuantite(quantite);
            produit.setPrix(prix);
            
            produit.setCategorie(categorie);
            produit.setUser(user);

            String uniqueFileName = saveFileToDisk(icon,name.trim());
            produit.setIconData(icon.getBytes());
            produit.setIcon(imageUrl+'/'+name);
            produit.setIconPath(UPLOAD_DIR+'/'+name);

            produitRepository.save(produit);
            response.setStatusCode(200);
            response.setMessage("Success");

        }catch (OurExeption e){
            response.setStatusCode(404);
            response.setMessage(e.getMessage());
        }catch (Exception e){
            response.setStatusCode(500);
            response.setMessage("Error Saving a Produit : " + e.getMessage());
        }
        return response;
    }


    @Override
    public Response findByName(String name) {
        Response response = new Response();

        try {
            Produit produit = produitRepository.findByName(name).orElseThrow(()-> new OurExeption("Produit not found"));
            ProduitDTO produitDTO = Mapper.mapProduitToProduitDTO(produit);
            response.setStatusCode(200);
            response.setMessage("Success");
            response.setProduit(produitDTO);

        }catch (OurExeption e){
            response.setStatusCode(404);
            response.setMessage(e.getMessage());
        }catch (Exception e){
            response.setStatusCode(500);
            response.setMessage("Error Finding a Produit : " + e.getMessage());
        }
        return response;
    }

    @Override
    public Response getAllProduits() {
        Response response = new Response();

        try {
            List<Produit> produitList = produitRepository.findAll(Sort.by(Sort.Direction.DESC, "id"));
            List<ProduitDTO> produitDTOList = Mapper.mapProduitListToProduitListDTO(produitList);
            response.setStatusCode(200);
            response.setMessage("Success");
            response.setProduitList(produitDTOList);

        }catch (OurExeption e){
            response.setStatusCode(404);
            response.setMessage(e.getMessage());
        }catch (Exception e){
            response.setStatusCode(500);
            response.setMessage("Error Getting all Produits : " + e.getMessage());
        }
        return response;
    }

    @Override
    public Response deleteProduit(Long produitId) {
        Response response = new Response();

        try {
            produitRepository.findById(produitId).orElseThrow(()-> new OurExeption("Produit Does not Exist"));
            produitRepository.deleteById(produitId);

            response.setStatusCode(200);
            response.setMessage("Success");


        }catch (OurExeption e){
            response.setStatusCode(404);
            response.setMessage(e.getMessage());
        }catch (Exception e){
            response.setStatusCode(500);
            response.setMessage("Error Deleting a Produit : " + e.getMessage());
        }
        return response;
    }

        private void ensureUploadDirectoryExists() throws IOException {
            Path uploadPath = Paths.get(UPLOAD_DIR);
            if (!Files.exists(uploadPath)) {
                Files.createDirectories(uploadPath);
            }
        }

        private String saveFileToDisk(MultipartFile file, String desiredFileName) throws IOException {
            // Vérifier si le nom de fichier est valide
            if (desiredFileName == null || desiredFileName.trim().isEmpty()) {
                throw new IOException("Nom de fichier invalide.");
            }

            // Extraire l'extension du fichier original
            String originalFileName = file.getOriginalFilename();
            String extension = "";
            if (originalFileName != null && !originalFileName.trim().isEmpty()) {
                extension = FilenameUtils.getExtension(originalFileName); // Extrait l'extension (par exemple, "png", "jpg")
            }

            // Ajouter l'extension au nom souhaité s'il n'en a pas déjà une
            String sanitizedFileName = StringUtils.cleanPath(desiredFileName.trim());
            if (!sanitizedFileName.contains(".") && !extension.isEmpty()) {
                sanitizedFileName += "." + extension;
            }

            // Créer le chemin d'upload
            Path uploadPath = Paths.get(UPLOAD_DIR);

            // Créer le répertoire s'il n'existe pas
            if (!Files.exists(uploadPath)) {
                Files.createDirectories(uploadPath);
            }

            // Construire le chemin complet du fichier
            Path filePath = uploadPath.resolve(sanitizedFileName);

            // Écrire le fichier sur le disque
            Files.write(filePath, file.getBytes());

            // Retourner le nom du fichier sauvegardé
            return filePath.getFileName().toString();
        }

    }
