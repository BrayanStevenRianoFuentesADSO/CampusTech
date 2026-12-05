package com.Campusland.campusTech_hub.service;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;
import javax.sql.DataSource;
import java.sql.Connection;
import java.sql.SQLException;
import com.Campusland.campusTech_hub.entity.Workshop;
import com.Campusland.campusTech_hub.repository.WorkshopRepository;
import com.Campusland.campusTech_hub.repository.EnrollmentRepository;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.dao.DataAccessException;
import com.Campusland.campusTech_hub.entity.User;
import com.Campusland.campusTech_hub.entity.Role;
import com.Campusland.campusTech_hub.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import java.util.UUID;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;
import java.time.LocalDateTime;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;

@SpringBootTest(properties = {
        "spring.datasource.url=jdbc:mysql://localhost:3306/campus_tech_test",
        "spring.jpa.hibernate.ddl-auto=update"
})
@ActiveProfiles("test")
class EnrollmentServiceIntegrationTest {

    @Autowired
    private EnrollmentService enrollmentService;

    @Autowired
    private DataSource dataSource;

    @Autowired
    private WorkshopRepository workshopRepository;

    @Autowired
    private EnrollmentRepository enrollmentRepository;

    @Autowired
    private JdbcTemplate jdbcTemplate;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Test
    void shouldLoadTestContext() throws SQLException {

        assertNotNull(enrollmentService);

        try (Connection connection = dataSource.getConnection()) {

            assertEquals(
                    "campus_tech_test",
                    connection.getCatalog());
        }

    }

    private void createFailingTrigger() {

        jdbcTemplate.execute("""
                CREATE TRIGGER test_fail_enrollment
                BEFORE INSERT ON enrollments
                FOR EACH ROW
                SIGNAL SQLSTATE '45000'
                SET MESSAGE_TEXT = 'Fallo controlado de inscripcion'
                """);
    }

    private void removeFailingTrigger() {

        jdbcTemplate.execute("""
                DROP TRIGGER IF EXISTS test_fail_enrollment
                """);
    }
    @Test
void shouldRollbackWhenEnrollmentFails() throws SQLException {

    try (Connection connection = dataSource.getConnection()) {
        assertEquals("campus_tech_test", connection.getCatalog());
    }

    String email = "rollback-" + UUID.randomUUID() + "@test.com";

    User user = new User(
            "Usuario Rollback",
            email,
            passwordEncoder.encode("CampusTest2026!"),
            Role.USER
    );

    user = userRepository.save(user);

    Workshop workshop = new Workshop(
            "Prueba de rollback",
            "Validacion de atomicidad transaccional",
            "Mentor de prueba",
            "Testing",
            LocalDateTime.now().plusDays(10),
            5
    );

    workshop = workshopRepository.save(workshop);

    Long workshopId = workshop.getId();
    Long userId = user.getId();

    try {

        assertEquals(0, workshop.getOccupiedSlots());

        assertFalse(
                enrollmentRepository.existsByUser_IdAndWorkshop_Id(
                        userId, workshopId
                )
        );

        removeFailingTrigger();
        createFailingTrigger();

        DataAccessException exception = assertThrows(
                DataAccessException.class,
                () -> enrollmentService.enroll(workshopId, email)
        );

        assertTrue(
                exception.getMostSpecificCause()
                        .getMessage()
                        .contains("Fallo controlado de inscripcion")
        );

        Workshop updatedWorkshop = workshopRepository
                .findById(workshopId)
                .orElseThrow();

        assertEquals(0, updatedWorkshop.getOccupiedSlots());
        assertEquals(5, updatedWorkshop.getAvailableSlots());

        assertFalse(
                enrollmentRepository.existsByUser_IdAndWorkshop_Id(
                        userId, workshopId
                )
        );

    } finally {

        removeFailingTrigger();

        enrollmentRepository
                .findByUser_IdAndWorkshop_Id(userId, workshopId)
                .ifPresent(enrollmentRepository::delete);

        workshopRepository.deleteById(workshopId);
        userRepository.deleteById(userId);
    }
}
}