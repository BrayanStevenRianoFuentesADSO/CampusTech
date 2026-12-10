-- CampusTech Hub: script completo de base de datos (estructura + datos de demo)
-- Uso: mysql -u<usuario> -p < campustech-db-completo.sql
-- Es seguro correrlo varias veces: usa IF NOT EXISTS e INSERT IGNORE.

CREATE DATABASE IF NOT EXISTS `CampusTech_db` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;
USE `CampusTech_db`;
SET NAMES utf8mb4;

-- Estructura
CREATE TABLE IF NOT EXISTS `users` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `email` varchar(254) NOT NULL,
  `name` varchar(150) NOT NULL,
  `password_hash` varchar(256) NOT NULL,
  `role` enum('ADMIN','USER') NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UK6dotkott2kjsp8vw4d0m25fb7` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE IF NOT EXISTS `workshops` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `category` varchar(100) NOT NULL,
  `description` text NOT NULL,
  `max_capacity` int NOT NULL,
  `mentor_name` varchar(150) NOT NULL,
  `occupied_slots` int NOT NULL,
  `scheduled_at` datetime(6) NOT NULL,
  `status` enum('CANCELADO','EN_CURSO','FINALIZADO','PROGRAMADO') NOT NULL,
  `title` varchar(150) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE IF NOT EXISTS `enrollments` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `enrolled_at` datetime(6) NOT NULL,
  `user_id` bigint NOT NULL,
  `workshop_id` bigint NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_enrollment_user_workshop` (`user_id`,`workshop_id`),
  KEY `FKb0x4xja5mlaen75xgmttil6r0` (`workshop_id`),
  CONSTRAINT `FK3hjx6rcnbmfw368sxigrpfpx0` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`),
  CONSTRAINT `FKb0x4xja5mlaen75xgmttil6r0` FOREIGN KEY (`workshop_id`) REFERENCES `workshops` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE IF NOT EXISTS `workshop_resources` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `resource_url` varchar(255) NOT NULL,
  `title` varchar(100) NOT NULL,
  `workshop_id` bigint NOT NULL,
  PRIMARY KEY (`id`),
  KEY `FK94248bvncj4oriiwtb66urjqc` (`workshop_id`),
  CONSTRAINT `FK94248bvncj4oriiwtb66urjqc` FOREIGN KEY (`workshop_id`) REFERENCES `workshops` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE IF NOT EXISTS `workshop_ratings` (
    id BIGINT NOT NULL AUTO_INCREMENT,
    score INT NOT NULL,
    comment VARCHAR(200) NULL,
    workshop_id BIGINT NOT NULL,
    user_id BIGINT NOT NULL,
    PRIMARY KEY (id),
    CONSTRAINT fk_workshop_ratings_workshop FOREIGN KEY (workshop_id) REFERENCES workshops (id),
    CONSTRAINT fk_workshop_ratings_user FOREIGN KEY (user_id) REFERENCES users (id)
);

-- Datos de demo (usuarios, talleres e inscripciones)
INSERT  IGNORE INTO `users` (`id`, `email`, `name`, `password_hash`, `role`) VALUES (1,'admin@campustech.com','Administrador','$2a$10$c7UP4B2GwEAPfNBuijLHdeyfSWxj03EVDU9Db9l/6HwmOpTy5mSi6','ADMIN'),(2,'camper@campustech.com','Camper de Prueba','$2a$10$3PR.eBc16CZduTmV2hV.nOcK34gkwCNOO7rBoiWH2p25IDzLHP.jS','USER'),(3,'valentina.rojas@campustech.com','Valentina Rojas','$2a$10$CuDzZ2OlZcZ8GGnV8WNqq.VrWpZsGtf5ExNUmYqtumOZ1/K7azXHy','USER'),(4,'santiago.perez@campustech.com','Santiago Pérez','$2a$10$xD67LMDGtxz69ZfgzYz5oeZAwysODWgnNgLoHfeqDjcQz2lLrhRne','USER'),(5,'mariana.gomez@campustech.com','Mariana Gómez','$2a$10$z/VSuOIlBvZll3Nmyor0EuoIoSU/vn/cVidtEgXMgbT6NUQnQ.aia','USER'),(6,'andres.castillo@campustech.com','Andrés Castillo','$2a$10$ZSItfSoBLO0AIk/VaiDJWuKa3SsvuB3FDJ5ORh0XpIOk2pPdkqCE2','USER'),(7,'laura.martinez@campustech.com','Laura Martínez','$2a$10$kNrbZ2c0Zn472ISoN5WHjek36g9Lg1SVjxjFenG92s/8e9nElue86','USER'),(8,'julian.herrera@campustech.com','Julián Herrera','$2a$10$psJY3UjYcovJL74clC/jWuTv83JMCP4LxahE12WkrR3i6juf9oG8K','USER');
INSERT  IGNORE INTO `workshops` (`id`, `category`, `description`, `max_capacity`, `mentor_name`, `occupied_slots`, `scheduled_at`, `status`, `title`) VALUES (17,'Backend','Crea tu primera API REST con Spring Boot, JPA y MySQL.',25,'Carlos Ramírez',4,'2026-12-09 08:00:00.000000','PROGRAMADO','Spring Boot desde cero'),(18,'Backend','Autenticación sin estado con Spring Security y tokens JWT.',20,'Diana López',2,'2026-12-10 14:00:00.000000','PROGRAMADO','Seguridad con JWT'),(19,'Frontend','ES6+, módulos, fetch y async/await aplicados a un proyecto real.',30,'Felipe Torres',3,'2026-12-11 08:00:00.000000','PROGRAMADO','JavaScript moderno'),(20,'Frontend','Flexbox, Grid y variables CSS para interfaces limpias y responsivas.',18,'Natalia Suárez',1,'2026-12-12 10:00:00.000000','PROGRAMADO','Diseño de interfaces con CSS'),(21,'Herramientas','Ramas, pull requests, revisiones y resolución de conflictos.',3,'Ricardo Mendoza',3,'2026-12-13 09:00:00.000000','PROGRAMADO','Git y GitHub en equipo'),(22,'DevOps','Contenedores, imágenes y docker compose para tu entorno local.',15,'Paola Jiménez',2,'2026-12-15 15:00:00.000000','PROGRAMADO','Docker para desarrolladores'),(23,'Bases de datos','Normalización, relaciones y consultas eficientes en MySQL.',22,'Héctor Vargas',2,'2026-12-16 08:00:00.000000','PROGRAMADO','SQL y modelado de datos'),(24,'Habilidades blandas','Vocabulario y lectura de documentación técnica en inglés.',12,'Sofía Navarro',2,'2026-12-17 16:00:00.000000','CANCELADO','Inglés técnico para devs');
INSERT  IGNORE INTO `enrollments` (`id`, `enrolled_at`, `user_id`, `workshop_id`) VALUES (1,'2026-12-07 14:39:13.219111',6,17),(2,'2026-12-07 14:39:13.247134',6,23),(3,'2026-12-07 14:39:13.342275',8,18),(4,'2026-12-07 14:39:13.364106',8,23),(5,'2026-12-07 14:39:13.384247',8,24),(6,'2026-12-07 14:39:13.477154',3,17),(7,'2026-12-07 14:39:13.500711',3,18),(8,'2026-12-07 14:39:13.540430',3,21),(9,'2026-12-07 14:39:13.646050',2,17),(10,'2026-12-07 14:39:13.673973',2,19),(11,'2026-12-07 14:39:13.773859',4,17),(12,'2026-12-07 14:39:13.796161',4,22),(13,'2026-12-07 14:39:13.830510',4,21),(14,'2026-12-07 14:39:13.926726',7,19),(15,'2026-12-07 14:39:13.949043',7,24),(16,'2026-12-07 14:39:13.971153',7,22),(17,'2026-12-07 14:39:14.064702',5,19),(18,'2026-12-07 14:39:14.086895',5,20),(19,'2026-12-07 14:39:14.156756',5,21);
