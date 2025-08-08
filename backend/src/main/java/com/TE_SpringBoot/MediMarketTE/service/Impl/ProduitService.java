package com.TE_SpringBoot.MediMarketTE.service.Impl;

import com.TE_SpringBoot.MediMarketTE.dao.entities.Categorie;
import com.TE_SpringBoot.MediMarketTE.dao.entities.Produit;
import com.TE_SpringBoot.MediMarketTE.dao.entities.User;
import com.TE_SpringBoot.MediMarketTE.dao.repository.CategorieRepository;
import com.TE_SpringBoot.MediMarketTE.dao.repository.ProduitRepository;
import com.TE_SpringBoot.MediMarketTE.dao.repository.UserRepository;
import com.TE_SpringBoot.MediMarketTE.dto.ProduitDTO;
import com.TE_SpringBoot.MediMarketTE.dto.Response.Response1;
import com.TE_SpringBoot.MediMarketTE.dto.mapper.Mapper;
import com.TE_SpringBoot.MediMarketTE.exceptions.OurExeption;
import com.TE_SpringBoot.MediMarketTE.exceptions.ProductNotFoundException;
import com.TE_SpringBoot.MediMarketTE.service.interfaces.IProduitService;

import lombok.AllArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;
import org.apache.commons.io.FilenameUtils;

import java.awt.*;
import java.io.IOException;
import java.math.BigDecimal;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.stream.Collectors;

@Service
@AllArgsConstructor
public class ProduitService implements IProduitService {

    @Autowired
    private ProduitRepository produitRepository;
    @Autowired
    private CategorieRepository categorieRepository;
    @Autowired
     private UserRepository userRepository;
    private final ModelMapper modelMapper;

    private static final String UPLOAD_DIR = System.getProperty("user.dir").replace("\\", "/") + "/uploads/images/produit";
    private static final String imageUrl = "http://localhost:9097/produits/upload/image";
//    private static final String imageUrl = ServletUriComponentsBuilder.fromCurrentContextPath()
//            .path("/api/produits/upload/image/")
//            .path(uniqueFileName)
//            .toUriString();


    @Override
    public Response1 saveProduit(Long categorieId, Long userId, String name, String description, Integer quantite, BigDecimal prix, MultipartFile icon) throws IOException {
        Response1 response = new Response1();

            ensureUploadDirectoryExists();
            Categorie categorie = categorieRepository.findById(categorieId).orElseThrow(()-> new OurExeption("Categorie not found"));
            User user = userRepository.findById(userId).orElseThrow(()-> new OurExeption("User not found"));

            Produit produit = new Produit();
            produit.setName(name);
            produit.setDescription(description);
            produit.setQuantite(quantite);
            produit.setPrix(prix);

            String uniqueFileName = saveFileToDisk(icon,name.trim());
            produit.setIconData(icon.getBytes());
            produit.setIcon(imageUrl + '/' + uniqueFileName); // uniqueFileName contient l'extension
            produit.setIconPath(UPLOAD_DIR+'/'+name);

            produit.setCategorie(categorie);
            produit.setUser(user);

            Produit savedProduit = produitRepository.save(produit);
            ProduitDTO produitDTO = Mapper.mapProduitToProduitDTO(savedProduit);
            response.setProduit(produitDTO);
           // produitRepository.save(produit);

        return response;
    }

    @Override
    public Response1 getProduitById(String produitId) {
        Response1 response = new Response1();

        Produit produit = produitRepository.findById(Long.valueOf(produitId)).orElseThrow(() -> new OurExeption("Produit not found"));
        ProduitDTO produitDTO = Mapper.mapProduitToProduitDTO(produit);
        response.setProduit(produitDTO);
        return response;
    }

    @Override
    public Produit getProductById1(Long produitId) {
        return produitRepository.findById(produitId)
                .orElseThrow(() -> new ProductNotFoundException("Product not found with id: " + produitId));
    }

    @Override
    public Response1 getProductById2(String produitId) {
        Response1 response = new Response1();

        Produit produit = produitRepository.findById(Long.valueOf(produitId)).orElseThrow(() -> new OurExeption("User not found"));
        if (produit == null) throw new OurExeption("Produit not found");
        ProduitDTO produitDTO = Mapper.mapProduitToProduitDTOPlusCategorie(produit);
        response.setProduit(produitDTO);
        return response;

    }

    @Override
    public Response1 findByName(String name) {
        Response1 response = new Response1();
        List<Produit> produits = produitRepository.findByNameContainingIgnoreCase(name);
        response.setProduitList(Mapper.mapProduitListToProduitListDTO(produits));
        return response;
    }



    public Response1 updateProduitWithImage(Long produitId, String name, String description,
                                            BigDecimal prix, Integer quantite, MultipartFile icon,
                                            Long categorieId) throws IOException {
        Response1 response = new Response1();
        Produit produit = produitRepository.findById(produitId)
                .orElseThrow(() -> new OurExeption("Produit not found"));

        if (name != null) produit.setName(name);
        if (description != null) produit.setDescription(description);
        if (prix != null) produit.setPrix(prix);
        if (quantite != null) produit.setQuantite(quantite);

        if (categorieId != null) {
            Categorie categorie = categorieRepository.findById(categorieId)
                    .orElseThrow(() -> new OurExeption("Categorie not found"));
            produit.setCategorie(categorie);
        }

        if (icon != null && !icon.isEmpty()) {
            String uniqueFileName = saveFileToDisk(icon, name.trim());
            produit.setIconData(icon.getBytes());
            produit.setIcon(imageUrl + '/' + uniqueFileName);
            produit.setIconPath(UPLOAD_DIR + '/' + name);
        }

        Produit updatedProduit = produitRepository.save(produit);
        ProduitDTO produitDTO = Mapper.mapProduitToProduitDTO(updatedProduit);
        response.setProduit(produitDTO);
        return response;
    }



//    @Override
//    public Response1 updateProduit(Long produitId, Long userId, String name, String description, Integer quantite, BigDecimal prix, MultipartFile icon) throws IOException {
//        Response1 response = new Response1();
//
//        Produit produit = produitRepository.findById(produitId)
//                .orElseThrow(() -> new OurExeption("Produit not found"));
//
//        if (!produit.getUser().getId().equals(userId)) {
//            response.setMessage("Vous n'êtes pas autorisé à modifier ce produit.");
//            return response;
//        }
//
//        if (name != null) produit.setName(name);
//        if (description != null) produit.setDescription(description);
//        if (quantite != null) produit.setQuantite(quantite);
//        if (prix != null) produit.setPrix(prix);
//
//        if (icon != null && !icon.isEmpty()) {
//            String uniqueFileName = saveFileToDisk(icon, name.trim());
//            produit.setIconData(icon.getBytes());
//            produit.setIcon(imageUrl + '/' + uniqueFileName);
//            produit.setIconPath(UPLOAD_DIR + '/' + name);
//        }
//
//        Produit updatedProduit = produitRepository.save(produit);
//        ProduitDTO produitDTO = Mapper.mapProduitToProduitDTO(updatedProduit);
//        response.setProduit(produitDTO);
//        response.setMessage("Produit mis à jour");
//
//        return response;
//    }


//    @Override
//    public Response1 findByName(String name) {
//        Response1 response = new Response1();
//
//        Produit produit = produitRepository.findFirstByName(name).orElseThrow(() -> new OurExeption("Produit not found"));
//            ProduitDTO produitDTO = Mapper.mapProduitToProduitDTO(produit);
//            response.setProduit(produitDTO);
//
//        return response;
//    }

    @Override
    public Response1 getAllProduits() {
        Response1 response = new Response1();

            List<Produit> produitList = produitRepository.findAll(Sort.by(Sort.Direction.DESC, "id"));
            List<ProduitDTO> produitDTOList = Mapper.mapProduitListToProduitListDTO(produitList);
            response.setProduitList(produitDTOList);

        return response;
    }

    @Override
    public Response1 deleteProduit(Long produitId) {
        Response1 response = new Response1();

            produitRepository.findById(produitId).orElseThrow(()-> new OurExeption("Produit Does not Exist"));
            produitRepository.deleteById(produitId);

            response.setMessage("Produit Deleted Successful");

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


//    @Override
//    public List<ProduitDTO> getBestSellingProduits() {
//        List<Object[]> rawData = produitRepository.findProduitsByTotalVendu();
//        return rawData.stream().map(obj -> {
//            Produit produit = (Produit) obj[0];
//            return convertToDto(produit); // ta méthode existante
//        }).collect(Collectors.toList());
//    }


    @Override
    public ProduitDTO convertToDto(Produit product) {

        ProduitDTO productDto= modelMapper.map(product, ProduitDTO.class);
        productDto.setStockEpuise(product.isOutOfStock());
        return productDto;
    }


//    public ProduitDTO convertToDto(Produit product) {
//        //Mappage entre objet product et objet productDTO
//        //on utilise ModelMapper pour convertir l'objet product de type Product en un nouvel objet productDto de type ProductDto
//        //Syntaxe Générale de ModelMapper
//        //T targetObject = modelMapper.map(sourceObject, TargetClass.class);
//        //Correspondance directe : Pour que le mappage automatique fonctionne correctement, il est conseillé que les noms des attributs dans les deux classes soient identiques
//        ProduitDTO productDto= modelMapper.map(product, ProduitDTO.class);
//        productDto.setStockEpuise(product.isOutOfStock()); // 👈 ajouter ça
//        //   List<Image> images= imageRepository.findByProductId(product.getId());
//        //stream().map(...) est très utile pour transformer les éléments d'une collection en appliquant une fonction de transformation
//        //  List<ImageDto> imageDtos= images.stream().map(image -> modelMapper.map(image,ImageDto.class)).toList();
//        //   productDto.setImages(imageDtos);
//        return productDto;
//
//    }
}
