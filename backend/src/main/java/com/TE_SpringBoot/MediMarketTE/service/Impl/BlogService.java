package com.TE_SpringBoot.MediMarketTE.service.Impl;

import com.TE_SpringBoot.MediMarketTE.dao.entities.BlogPost;
import com.TE_SpringBoot.MediMarketTE.dao.repository.BlogPostRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class BlogService {

    @Autowired
    private BlogPostRepository blogPostRepository;

    // Méthode pour enregistrer un nouvel article de blog
    public BlogPost save(BlogPost blogPost) {
        return blogPostRepository.save(blogPost); // Sauvegarde l'article dans la base de données
    }

    public List<BlogPost> findAll() {
        return blogPostRepository.findAll();  // Récupère tous les articles
    }

    public BlogPost findBySlug(String slug) {
        return blogPostRepository.findBySlug(slug);  // Trouve un article par son slug
    }
}