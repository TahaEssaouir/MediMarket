package com.TE_SpringBoot.MediMarketTE.web;


import com.TE_SpringBoot.MediMarketTE.dto.auth.Response;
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
    public ResponseEntity<Response> addNewCategorie(
            @RequestParam(value = "nonCategorie", required = false)String nonCategorie,
            @RequestParam(value = "description", required = false)String description
    ) {

        if (nonCategorie == null || nonCategorie.isEmpty() || description == null || description.isEmpty()) {
            Response response = new Response();
            response.setStatusCode(400);
            response.setMessage("Please fill all the required fields");
            return ResponseEntity.status(response.getStatusCode()).body(response);
        }
        Response response = categorieService.addNewCategorie(nonCategorie, description);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @GetMapping("/all")
    public ResponseEntity<Response> getAllCategories() {
        Response response = categorieService.getAllCategories();
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @GetMapping("/categorie-by-produits/{categorieId}")
    public ResponseEntity<Response> getCategorieProduits(@PathVariable String categorieId) {
        Response response = categorieService.getCategorieProduits(categorieId);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @PutMapping("/update/{categorieId}")
  //  @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<Response> updateCategorie(@PathVariable Long categorieId,
                                                    @RequestParam(value = "nonCategorie", required = false)String nonCategorie,
                                                    @RequestParam(value = "description", required = false)String description) {

        Response response = categorieService.updateCategorie(categorieId, nonCategorie, description);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @DeleteMapping("/delete/{categorieId}")
  //  @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<Response> deleteCategorie(@PathVariable Long categorieId){
        Response response = categorieService.deleteCategorie(categorieId);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

}


