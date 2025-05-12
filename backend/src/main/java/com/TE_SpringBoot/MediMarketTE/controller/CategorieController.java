package com.TE_SpringBoot.MediMarketTE.controller;


import com.TE_SpringBoot.MediMarketTE.dto.Response.Response1;
import com.TE_SpringBoot.MediMarketTE.service.interfaces.ICategorieService;
import com.TE_SpringBoot.MediMarketTE.service.interfaces.IProduitService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;


@RestController
@RequestMapping("/categories")
public class CategorieController {

    @Autowired
    private ICategorieService categorieService;
    @Autowired
    private IProduitService produitService;


    @PostMapping("/add")
   // @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<Response1> addNewCategorie(
            @RequestParam(value = "nonCategorie", required = false)String nonCategorie,
            @RequestParam(value = "description", required = false)String description
    ) {

        if (nonCategorie == null || nonCategorie.isEmpty() || description == null || description.isEmpty()) {
            Response1 response = new Response1();

            response.setMessage("Please fill all the required fields");
            return ResponseEntity.ok(response);
        }
        Response1 response = categorieService.addNewCategorie(nonCategorie, description);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/all")
    public ResponseEntity<Response1> getAllCategories() {
        Response1 response = categorieService.getAllCategories();
        return ResponseEntity.ok(response);
    }

    @GetMapping("/categorie-by-produits/{nonCategorie}")
    public ResponseEntity<Response1> getCategorieProduitsByNom(@PathVariable String nonCategorie) {
        Response1 response = categorieService.getCategorieProduitsByNom(nonCategorie);
        return ResponseEntity.ok(response);
    }

    @PutMapping("/update/{categorieId}")
  //  @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<Response1> updateCategorie(@PathVariable Long categorieId,
                                                    @RequestParam(value = "nonCategorie", required = false)String nonCategorie,
                                                    @RequestParam(value = "description", required = false)String description) {

        Response1 response = categorieService.updateCategorie(categorieId, nonCategorie, description);
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/delete/{categorieId}")
  //  @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<Response1> deleteCategorie(@PathVariable Long categorieId){
        Response1 response = categorieService.deleteCategorie(categorieId);
        return ResponseEntity.ok(response);
    }

}


