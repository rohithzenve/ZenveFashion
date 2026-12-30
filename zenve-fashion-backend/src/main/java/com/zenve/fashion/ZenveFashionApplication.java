package com.zenve.fashion;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class ZenveFashionApplication {

	public static void main(String[] args) {
		SpringApplication.run(ZenveFashionApplication.class, args);
	}

}
