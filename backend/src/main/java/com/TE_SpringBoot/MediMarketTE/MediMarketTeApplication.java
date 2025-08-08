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

			/*if(userRepository.findByEmail("Ahmed@gmail.com").isEmpty()) {
			User user1 = new User();
			user1.setFullName("Essaouir Ahmed");
			user1.setEmail("Ahmed@gmail.com");
			user1.setPassword(bCryptPasswordEncoder.encode("Ahmed"));
			user1.setPhone("0620071433");
			user1.setRole(Role.USER);
			userRepository.save(user1);
			}

			if(userRepository.findByEmail("Rachid@gmail.com").isEmpty()) {
				User user2 = new User();
				user2.setFullName("Essaouir Rachid");
				user2.setEmail("Rachid@gmail.com");
				user2.setPassword(bCryptPasswordEncoder.encode("Rachid"));
				user2.setPhone("065057165");
				user2.setRole(Role.FOURNISSEUR);
				userRepository.save(user2);
			}*/

		};
	}
}
