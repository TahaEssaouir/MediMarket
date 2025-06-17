package com.TE_SpringBoot.MediMarketTE.controller;

import com.TE_SpringBoot.MediMarketTE.dao.entities.BlogPost;
import com.TE_SpringBoot.MediMarketTE.service.Impl.BlogService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/blog")
public class BlogController {

    @Autowired
    private BlogService blogService;

    @PostMapping
    public ResponseEntity<BlogPost> createBlogPost(@RequestBody BlogPost blogPost) {
        BlogPost createdBlogPost = blogService.save(blogPost);
        return ResponseEntity.status(201).body(createdBlogPost); // Retourne un code 201 pour la création
    }

    // Endpoint pour récupérer tous les articles de blog
    @GetMapping("/all")
    public ResponseEntity<List<BlogPost>> getAllBlogPosts() {
        List<BlogPost> blogPosts = blogService.findAll();
        return ResponseEntity.ok(blogPosts);
    }

    // Endpoint pour récupérer un article de blog par son slug
    @GetMapping("/{slug}")
    public ResponseEntity<BlogPost> getBlogPostBySlug(@PathVariable String slug) {
        BlogPost blogPost = blogService.findBySlug(slug);
        if (blogPost == null) {
            return ResponseEntity.notFound().build();  // Retourne 404 si l'article n'est pas trouvé
        }
        return ResponseEntity.ok(blogPost);  // Retourne l'article trouvé
    }
}