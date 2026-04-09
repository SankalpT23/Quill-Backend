package com.Quill.backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.jdbc.core.JdbcTemplate;

@SpringBootApplication
public class BackendApplication {

	public static void main(String[] args) {
		SpringApplication.run(BackendApplication.class, args);
	}

	@Bean
	public CommandLineRunner schemaFixer(JdbcTemplate jdbcTemplate) {
		return args -> {
			try {
				jdbcTemplate.execute("ALTER TABLE posts ALTER COLUMN content TYPE TEXT");
				jdbcTemplate.execute("ALTER TABLE posts ALTER COLUMN image_url TYPE TEXT");
				jdbcTemplate.execute("ALTER TABLE posts ALTER COLUMN title TYPE TEXT");
				System.out.println("========== SCHEMA FIX APPLIED SUCCESSFULLY ==========");
			} catch (Exception e) {
				System.out.println("Schema modification skipped or already done.");
			}
		};
	}
}
