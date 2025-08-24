package com.TE_SpringBoot.MediMarketTE.controller.mail;

import com.TE_SpringBoot.MediMarketTE.service.Email.InvoiceMailService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/mail")
@RequiredArgsConstructor
public class MailController {

    private final OrderQuery orderQuery;
    private final InvoiceMailService invoiceMailService;

    @PostMapping("/send-invoice/{orderId}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<String> sendInvoice(
            @PathVariable Long orderId,
            @RequestParam(value = "redirect", required = false) String orderUrl
    ) {
        var view = orderQuery.getDetailForAuthenticatedUser(orderId);
        invoiceMailService.sendInvoiceHtml(view, orderUrl);
        return ResponseEntity.ok("Facture envoyée à " + view.customerEmail());
    }
}