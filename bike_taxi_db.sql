-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Feb 07, 2026 at 12:54 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `bike_taxi_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `rides`
--

CREATE TABLE `rides` (
  `id` int(11) NOT NULL,
  `rider_id` int(11) NOT NULL,
  `captain_id` int(11) DEFAULT NULL,
  `pickup_lat` decimal(10,8) NOT NULL,
  `pickup_lng` decimal(11,8) NOT NULL,
  `drop_lat` decimal(10,8) NOT NULL,
  `drop_lng` decimal(11,8) NOT NULL,
  `pickup_address` text DEFAULT NULL,
  `drop_address` text DEFAULT NULL,
  `status` enum('REQUESTED','ACCEPTED','ARRIVED','ON_TRIP','COMPLETED','CANCELLED') DEFAULT 'REQUESTED',
  `fare` decimal(10,2) DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  `surge_multiplier` decimal(3,2) DEFAULT 1.00,
  `otp` varchar(6) DEFAULT NULL,
  `rating` int(11) DEFAULT NULL,
  `sos_alert` tinyint(1) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `rides`
--

INSERT INTO `rides` (`id`, `rider_id`, `captain_id`, `pickup_lat`, `pickup_lng`, `drop_lat`, `drop_lng`, `pickup_address`, `drop_address`, `status`, `fare`, `createdAt`, `updatedAt`, `surge_multiplier`, `otp`, `rating`, `sos_alert`) VALUES
(1, 1, 2, 12.97000000, 77.59000000, 13.00000000, 77.65000000, 'Home', 'Office', 'ACCEPTED', 20.00, '2026-02-07 11:34:32', '2026-02-07 11:34:37', 1.00, NULL, NULL, 0),
(2, 1, NULL, 12.97000000, 77.59000000, 13.00000000, 77.65000000, 'Home', 'Office', 'REQUESTED', 20.00, '2026-02-07 11:35:49', '2026-02-07 11:35:49', 1.00, NULL, NULL, 0),
(3, 1, 2, 12.97000000, 77.59000000, 13.00000000, 77.65000000, 'Home', 'Office', 'ACCEPTED', 20.00, '2026-02-07 11:35:52', '2026-02-07 11:35:55', 1.00, NULL, NULL, 0),
(4, 1, 2, 12.97000000, 77.59000000, 13.00000000, 77.65000000, 'Home', 'Office', 'CANCELLED', 20.00, '2026-02-07 11:36:48', '2026-02-07 11:36:59', 1.00, NULL, NULL, 0),
(5, 1, NULL, 12.97000000, 77.59000000, 13.00000000, 77.65000000, 'Home', 'Office', 'CANCELLED', 20.00, '2026-02-07 11:38:23', '2026-02-07 11:38:27', 1.00, NULL, NULL, 0),
(6, 1, NULL, 12.97000000, 77.59000000, 13.00000000, 77.65000000, 'Home', 'Office', 'CANCELLED', 20.00, '2026-02-07 11:38:28', '2026-02-07 11:38:34', 1.00, NULL, NULL, 0),
(7, 1, 2, 12.97000000, 77.59000000, 13.00000000, 77.65000000, 'Home', 'Office', 'COMPLETED', 20.00, '2026-02-07 11:38:35', '2026-02-07 11:38:50', 1.00, NULL, NULL, 0),
(8, 1, NULL, 12.97000000, 77.59000000, 13.00000000, 77.60000000, 'Indiranagar', 'Koramangala', 'REQUESTED', 20.00, '2026-02-07 11:43:19', '2026-02-07 11:43:19', 1.00, '5148', NULL, 0),
(9, 1, 2, 12.97000000, 77.59000000, 13.00000000, 77.60000000, 'Indiranagar', 'Koramangala', 'COMPLETED', 20.00, '2026-02-07 11:43:40', '2026-02-07 11:44:08', 1.00, '7366', NULL, 0),
(10, 1, 2, 12.97000000, 77.59000000, 13.00000000, 77.60000000, 'Indiranagar', 'Koramangala', 'CANCELLED', 20.00, '2026-02-07 11:44:10', '2026-02-07 11:44:29', 1.00, '3608', NULL, 1),
(11, 1, NULL, 12.97000000, 77.59000000, 13.00000000, 77.60000000, 'Indiranagar', 'Koramangala', 'REQUESTED', 20.00, '2026-02-07 11:44:30', '2026-02-07 11:44:30', 1.00, '6193', NULL, 0),
(12, 1, NULL, 12.95936244, 77.58759013, 12.94698274, 77.60992169, 'Lat: 12.9594, Lng: 77.5876', 'Lat: 12.9470, Lng: 77.6099', 'REQUESTED', 20.00, '2026-02-07 11:50:52', '2026-02-07 11:50:52', 1.00, '6686', NULL, 0),
(13, 1, NULL, 12.95936244, 77.58759013, 12.94698274, 77.60992169, 'Lat: 12.9594, Lng: 77.5876', 'Lat: 12.9470, Lng: 77.6099', 'REQUESTED', 20.00, '2026-02-07 11:50:56', '2026-02-07 11:50:56', 1.00, '2173', NULL, 0),
(14, 1, 2, 12.95936244, 77.58759013, 12.94698274, 77.60992169, 'Lat: 12.9594, Lng: 77.5876', 'Lat: 12.9470, Lng: 77.6099', 'ON_TRIP', 20.00, '2026-02-07 11:51:00', '2026-02-07 11:51:09', 1.00, '3853', NULL, 0);

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `phone` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('RIDER','CAPTAIN') NOT NULL,
  `status` enum('ONLINE','OFFLINE') DEFAULT 'OFFLINE',
  `current_lat` decimal(10,8) DEFAULT NULL,
  `current_lng` decimal(11,8) DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  `rating` decimal(3,2) DEFAULT 5.00
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `phone`, `email`, `password`, `role`, `status`, `current_lat`, `current_lng`, `createdAt`, `updatedAt`, `rating`) VALUES
(1, 'Test Rider', '9999999999', 'rider@test.com', '$2a$10$4b39/TZd6yNtmDudvtDpGe9hYOclXFPdaBiW6TCqSJHoc8RibN5X2', 'RIDER', 'OFFLINE', NULL, NULL, '2026-02-07 11:30:35', '2026-02-07 11:30:35', 5.00),
(2, 'Test Captain', '8888888888', 'captain@test.com', '$2a$10$4b39/TZd6yNtmDudvtDpGe9hYOclXFPdaBiW6TCqSJHoc8RibN5X2', 'CAPTAIN', 'ONLINE', 13.01400000, 77.63400000, '2026-02-07 11:30:35', '2026-02-07 11:36:09', 5.00);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `rides`
--
ALTER TABLE `rides`
  ADD PRIMARY KEY (`id`),
  ADD KEY `rider_id` (`rider_id`),
  ADD KEY `captain_id` (`captain_id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `phone` (`phone`),
  ADD UNIQUE KEY `email` (`email`),
  ADD UNIQUE KEY `phone_2` (`phone`),
  ADD UNIQUE KEY `email_2` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `rides`
--
ALTER TABLE `rides`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `rides`
--
ALTER TABLE `rides`
  ADD CONSTRAINT `rides_ibfk_1` FOREIGN KEY (`rider_id`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `rides_ibfk_2` FOREIGN KEY (`captain_id`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `rides_ibfk_3` FOREIGN KEY (`rider_id`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `rides_ibfk_4` FOREIGN KEY (`captain_id`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
