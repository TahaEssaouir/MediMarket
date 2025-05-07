package com.TE_SpringBoot.MediMarketTE.service.Impl;

import com.TE_SpringBoot.MediMarketTE.dao.entities.Categorie;
import com.TE_SpringBoot.MediMarketTE.dao.entities.Produit;
import com.TE_SpringBoot.MediMarketTE.dao.entities.User;
import com.TE_SpringBoot.MediMarketTE.dao.repository.CategorieRepository;
import com.TE_SpringBoot.MediMarketTE.dao.repository.ProduitRepository;
import com.TE_SpringBoot.MediMarketTE.dao.repository.UserRepository;
import com.TE_SpringBoot.MediMarketTE.dto.ProduitDTO;
import com.TE_SpringBoot.MediMarketTE.dto.auth.Response;
import com.TE_SpringBoot.MediMarketTE.dto.mapper.Utils;
import com.TE_SpringBoot.MediMarketTE.exceptions.OurExeption;
import com.TE_SpringBoot.MediMarketTE.service.interfaces.IProduitService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class ProduitService implements IProduitService {

    @Autowired
    private ProduitRepository produitRepository;
    @Autowired
    private CategorieRepository categorieRepository;
    @Autowired
     private UserRepository userRepository;

    @Override
    public Response saveProduit(Long categorieId,Long userId, Produit produitRequest) {
          Response response = new Response();

        try {

            Categorie categorie = categorieRepository.findById(categorieId).orElseThrow(()-> new OurExeption("Categorie not found"));
            User user = userRepository.findById(userId).orElseThrow(()-> new OurExeption("User not found"));

            produitRequest.setCategorie(categorie);
            produitRequest.setUser(user);
            produitRepository.save(produitRequest);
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
            ProduitDTO produitDTO = Utils.mapProduitToProduitDTO(produit);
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
            List<ProduitDTO> produitDTOList = Utils.mapProduitListToProduitListDTO(produitList);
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



}
