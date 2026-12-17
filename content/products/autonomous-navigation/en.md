---
name: Autonomous Navigation for UAV
area: Autonomy
order: 1
imageAlt: Drone approaching a ship’s landing deck at sea
tileTag: R&D
tileTitle: Navigation
tileSubtitle: UAV autonomy
---

We develop autonomous navigation software that lets drones carry out missions on their own, even where GPS is unavailable. Through Real-to-Sim-to-Real, perception, navigation and decision models are trained and verified in digital twins and then deployed on real aircraft, connecting mission design, onboard deployment and verification.

## Core technology

### Mission design

Digital twins recreate operating environments and military assets, and each mission is defined by its stages and its rules for success, abort and return.

### Mission automation

Data generated in digital twins trains perception, navigation and decision models. LiDAR and camera-based SLAM estimates position without GPS.

### Onboard deployment

Trained models become software that runs on the aircraft and connects to sensors, flight controllers and ground control through PX4 and ROS2.

### Verification and validation

Test cases and performance metrics are generated and flight logs analyzed. Field results feed back into simulation.

## Mission Packs

### Maritime Mission Pack

A GPS-denied shipboard take-off and landing proof of concept with the ROK Navy established camera-based landing-zone detection and relative 6-DoF pose estimation. The pack can extend to UAV launch and recovery from USVs and small-cargo delivery between vessels.

### Confined-Space Pack

Wind turbine interior inspections established GPS-denied flight in narrow spaces with LiDAR SLAM and 3D mapping. The pack can extend to tunnel and trench reconnaissance.

### Woodland Mission Pack

LiDAR–vision navigation supports reconnaissance in woods and mountains, with multiple drones working together to support artillery route planning. The pack is being field-tested on U.S.-built drones in the United States.
