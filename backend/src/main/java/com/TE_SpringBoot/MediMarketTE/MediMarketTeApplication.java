package com.TE_SpringBoot.MediMarketTE;

import com.TE_SpringBoot.MediMarketTE.dao.entities.User;
import com.TE_SpringBoot.MediMarketTE.dao.repository.UserRepository;
import com.TE_SpringBoot.MediMarketTE.enums.Role;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

@SpringBootApplication(scanBasePackages = "com.TE_SpringBoot.MediMarketTE")
public class MediMarketTeApplication {

	public static void main(String[] args) {
		SpringApplication.run(MediMarketTeApplication.class, args);
	}

	@Bean
	CommandLineRunner run(UserRepository userRepository, BCryptPasswordEncoder bCryptPasswordEncoder) {
		return args -> {
			if(userRepository.findByEmail("Taha@gmail.com").isEmpty()) {
				User admin = new User();
				admin.setFullName("Essaouir Taha");
				admin.setEmail("Taha@gmail.com");
				admin.setPassword(bCryptPasswordEncoder.encode("Taha123"));
				admin.setPhone("0620071433");
				admin.setRole(Role.ADMIN);
				userRepository.save(admin);

			}
		};
	}
}
