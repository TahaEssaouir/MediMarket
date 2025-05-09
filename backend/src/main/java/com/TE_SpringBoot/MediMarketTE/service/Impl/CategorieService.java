package com.TE_SpringBoot.MediMarketTE.service.Impl;

import com.TE_SpringBoot.MediMarketTE.dao.entities.Categorie;
import com.TE_SpringBoot.MediMarketTE.dao.repository.CategorieRepository;
import com.TE_SpringBoot.MediMarketTE.dto.CategorieDTO;
import com.TE_SpringBoot.MediMarketTE.dto.auth.Response;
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
    public Response addNewCategorie(String nonCategorie, String description) {
        Response response = new Response();

        try {
            Categorie categorie = new Categorie();
            categorie.setNonCategorie(nonCategorie);
            categorie.setDescription(description);
            Categorie sevedCategorie =categorieRepository.save(categorie);
            CategorieDTO categorieDTO = Mapper.mapCategorieToCategorieDTO(sevedCategorie);
            response.setStatusCode(200);
            response.setMessage("successful");
            response.setCategorie(categorieDTO);

        }
        catch (Exception e){
            response.setStatusCode(500);
            response.setMessage("Error adding Categorie" + e.getMessage());
        }
        return response;
    }

    @Override
    public Response getAllCategories() {
        Response response = new Response();

        try {
            List<Categorie> categorieList = categorieRepository.findAll(Sort.by(Sort.Direction.DESC, "id"));
            List<CategorieDTO> categorieDTOList = Mapper.mapCategorieListToCategorieListDTO(categorieList);
            response.setStatusCode(200);
            response.setMessage("successful");
            response.setCategorieList(categorieDTOList);

        }
        catch (Exception e){
            response.setStatusCode(500);
            response.setMessage("Error adding Categorie" + e.getMessage());
        }
        return response;
    }

    @Override
    public Response deleteCategorie(Long categorieId) {
        Response response = new Response();

        try {
            categorieRepository.findById(categorieId).orElseThrow(() -> new OurExeption("Categorie not found"));
            categorieRepository.deleteById(categorieId);
            response.setStatusCode(200);
            response.setMessage("successful");

        }catch (OurExeption e){
            response.setStatusCode(404);
            response.setMessage(e.getMessage());
        }
        catch (Exception e){
            response.setStatusCode(500);
            response.setMessage("Error adding Categorie" + e.getMessage());
        }
        return response;
    }

    @Override
    public Response updateCategorie(Long categorieId, String nonCategorie, String description) {
        Response response = new Response();

        try {
            Categorie categorie =  categorieRepository.findById(categorieId).orElseThrow(() -> new OurExeption("Categorie not found"));
            if (nonCategorie != null) categorie.setNonCategorie(nonCategorie);
            if (description != null) categorie.setDescription(description);

            Categorie updatedCategorie =categorieRepository.save(categorie);
            CategorieDTO categorieDTO = Mapper.mapCategorieToCategorieDTO(updatedCategorie);

            response.setStatusCode(200);
            response.setMessage("successful");
            response.setCategorie(categorieDTO);

        }catch (OurExeption e){
            response.setStatusCode(404);
            response.setMessage(e.getMessage());
        }
        catch (Exception e){
            response.setStatusCode(500);
            response.setMessage("Error adding Categorie" + e.getMessage());
        }
        return response;
    }

    @Override
    public Response getCategorieProduits(String categorieId) {
        Response response = new Response();

        try {
           Categorie categorie = categorieRepository.findById(Long.valueOf(categorieId)).orElseThrow(() -> new OurExeption("Categorie not found"));
           CategorieDTO categorieDTO = Mapper.mapCategorieToCategorieDTOPlusProduits(categorie);
           response.setStatusCode(200);
            response.setMessage("successful");
            response.setCategorie(categorieDTO);

        }catch (OurExeption e){
            response.setStatusCode(404);
            response.setMessage(e.getMessage());
        }
        catch (Exception e){
            response.setStatusCode(500);
            response.setMessage("Error adding Categorie" + e.getMessage());
        }
        return response;
    }

    @Override
    public Response getByNom(String nonCategorie) {
        Response response = new Response();

        try {
            List<Categorie> findByNom = categorieRepository.findByNom(nonCategorie);
            List<CategorieDTO> categorieDTOList = Mapper.mapCategorieListToCategorieListDTO(findByNom);
            response.setStatusCode(200);
            response.setMessage("successful");
            response.setCategorieList(categorieDTOList);

        }catch (OurExeption e){
            response.setStatusCode(404);
            response.setMessage(e.getMessage());
        }
        catch (Exception e){
            response.setStatusCode(500);
            response.setMessage("Error adding Categorie" + e.getMessage());
        }
        return response;
    }
}
