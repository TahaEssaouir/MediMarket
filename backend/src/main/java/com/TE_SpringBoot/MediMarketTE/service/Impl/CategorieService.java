package com.TE_SpringBoot.MediMarketTE.service.Impl;

import com.TE_SpringBoot.MediMarketTE.dao.entities.Categorie;
import com.TE_SpringBoot.MediMarketTE.dao.repository.CategorieRepository;
import com.TE_SpringBoot.MediMarketTE.dto.CategorieDTO;
import com.TE_SpringBoot.MediMarketTE.dto.Response.Response;
import com.TE_SpringBoot.MediMarketTE.dto.Response.Response1;
import com.TE_SpringBoot.MediMarketTE.dto.mapper.Mapper;
import com.TE_SpringBoot.MediMarketTE.exceptions.OurExeption;
import com.TE_SpringBoot.MediMarketTE.service.interfaces.ICategorieService;
import lombok.AllArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@AllArgsConstructor
public class CategorieService implements ICategorieService {

    @Autowired
    private CategorieRepository categorieRepository;

    @Override
    public Response1 addNewCategorie(String nonCategorie, String description) {
        Response1 response = new Response1();

        try {
            Categorie categorie = new Categorie();
            categorie.setNonCategorie(nonCategorie);
            categorie.setDescription(description);

        if (categorieRepository.existsByNonCategorie(categorie.getNonCategorie()) ) {
            throw new OurExeption(categorie.getNonCategorie() + " is already Exists");
        }
            Categorie sevedCategorie =categorieRepository.save(categorie);
            CategorieDTO categorieDTO = Mapper.mapCategorieToCategorieDTO(sevedCategorie);
            response.setCategorie(categorieDTO);

    }catch (OurExeption e){
        response.setMessage(e.getMessage());

    } catch (Exception e){
        response.setMessage("Error " + e.getMessage());
    }
        return response;
    }

    @Override
    public Response1 getAllCategories() {
        Response1 response = new Response1();

            List<Categorie> categorieList = categorieRepository.findAll(Sort.by(Sort.Direction.DESC, "id"));
            List<CategorieDTO> categorieDTOList = Mapper.mapCategorieListToCategorieListDTO(categorieList);
            response.setCategorieList(categorieDTOList);


        return response;
    }

    @Override
    public Response1 deleteCategorie(Long categorieId) {
        Response1 response = new Response1();

            categorieRepository.findById(categorieId).orElseThrow(() -> new OurExeption("Categorie not found"));
            categorieRepository.deleteById(categorieId);
            response.setMessage("Categorie Deleted Successful");

        return response;
    }

    @Override
    public Response1 updateCategorie(Long categorieId, String nonCategorie, String description) {
        Response1 response = new Response1();


            Categorie categorie =  categorieRepository.findById(categorieId).orElseThrow(() -> new OurExeption("Categorie not found"));
            if (nonCategorie != null) categorie.setNonCategorie(nonCategorie);
            if (description != null) categorie.setDescription(description);

            Categorie updatedCategorie =categorieRepository.save(categorie);
            CategorieDTO categorieDTO = Mapper.mapCategorieToCategorieDTO(updatedCategorie);
            response.setCategorie(categorieDTO);

        return response;
    }

    @Override
    public Response1 getCategorieProduitsByNom(String nonCategorie) {
        Response1 response = new Response1();

        Categorie categorie = categorieRepository.findByNonCategorie(nonCategorie);
        if (categorie == null) throw new OurExeption("Categorie not found");

        CategorieDTO categorieDTO = Mapper.mapCategorieToCategorieDTOPlusProduits(categorie);
        response.setCategorie(categorieDTO);

        return response;
    }

//    @Override
//    public Response getByNom(String nonCategorie) {
//        Response response = new Response();
//
//        try {
//            List<Categorie> findByNom = categorieRepository.findByNom(nonCategorie);
//            List<CategorieDTO> categorieDTOList = Mapper.mapCategorieListToCategorieListDTO(findByNom);
//            response.setStatusCode(200);
//            response.setMessage("successful");
//            response.setCategorieList(categorieDTOList);
//
//        }catch (OurExeption e){
//            response.setStatusCode(404);
//            response.setMessage(e.getMessage());
//        }
//        catch (Exception e){
//            response.setStatusCode(500);
//            response.setMessage("Error adding Categorie" + e.getMessage());
//        }
//        return response;
//    }
}
