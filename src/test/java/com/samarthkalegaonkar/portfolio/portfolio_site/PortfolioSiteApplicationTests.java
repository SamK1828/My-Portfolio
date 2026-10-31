package com.samarthkalegaonkar.portfolio.portfolio_site;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.hamcrest.Matchers.containsString;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.view;

@SpringBootTest
@AutoConfigureMockMvc
class PortfolioSiteApplicationTests {

	@Autowired
	private MockMvc mockMvc;

	@Test
	void homePageRendersPortfolio() throws Exception {
		mockMvc.perform(get("/"))
				.andExpect(status().isOk())
				.andExpect(view().name("index"))
				.andExpect(content().string(containsString("Samarth Deelip Kalegaonkar")))
				.andExpect(content().string(containsString("Programmer Analyst Trainee")))
				.andExpect(content().string(containsString("React + Spring Boot Student Manager")))
				.andExpect(content().string(containsString("Java Object-Oriented Programming")));
	}

	@Test
	void servesPortfolioStylesheet() throws Exception {
		mockMvc.perform(get("/css/portfolio-style.css"))
				.andExpect(status().isOk())
				.andExpect(content().string(containsString(".hero")));
	}

	@Test
	void servesPortfolioScript() throws Exception {
		mockMvc.perform(get("/js/modern-portfolio.js"))
				.andExpect(status().isOk())
				.andExpect(content().string(containsString("initMobileMenu")));
	}

	@Test
	void servesResumeDownload() throws Exception {
		mockMvc.perform(get("/files/SamarthDeelipKalegaonkarResume.pdf"))
				.andExpect(status().isOk())
				.andExpect(content().contentTypeCompatibleWith(MediaType.APPLICATION_PDF));
	}
}
