# STREAMIFY PROJECT REPORT

<p align="center">
  <strong>TRIBHUVAN UNIVERSITY</strong><br>
  <strong>FACULTY OF HUMANITIES AND SOCIAL SCIENCE</strong><br><br>
  A Project Report<br>
  On<br>
  <strong>"Streamify: A Real-Time Language Exchange and Communication Platform"</strong><br><br>
  Submitted to<br>
  Department of Computer Application<br>
  National College of Computer Studies<br>
  In partial fulfilment of the requirements for Bachelor Degree in Computer Application<br><br>
  Submitted By:<br>
  <strong>Bishes Maharjan</strong><br><br>
  Under the supervision of<br>
  [Supervisor Name]<br><br>
  Tribhuvan University<br>
  Faculty of Humanities and Social Sciences<br>
  National College of Computer Studies<br><br>
  December, 2025
</p>

---

## SUPERVISOR’S RECOMMENDATION

The project work report entitled **“Streamify: A Real-Time Language Exchange and Communication Platform”** submitted by **Bishes Maharjan** of NCCS College, Paknajol, Kathmandu, is prepared under my supervision as per the procedure and format laid by the Faculty of Humanities and Social Science, Tribhuvan University, as partial fulfillment for the degree of Bachelors in Computer Application (BCA). I, therefore, recommend the project work for future evaluation.

<br><br>
---------------------------<br>
Mr. [Supervisor Name]<br>
Supervisor<br>
Department of Computer Application<br>
National College of Computer Studies<br>
Paknajol, Kathmandu

---

## LETTER OF APPROVAL

This is to certify that this project prepared by **Bishes Maharjan** entitled **“Streamify: A Real-Time Language Exchange and Communication Platform”** in partial fulfillment of the requirements for the Degree of Bachelor’s in Computer Application has been evaluated. In our opinion it is satisfactory in scope and quality as a project for the required degree.

<br>
<strong>SIGNATURE of Supervisor</strong><br>
[Supervisor Name]<br>
Faculty Member<br>
Department of Computer Application<br>
National College of Computer Studies<br>
Paknajol, Kathmandu

<br>
<strong>SIGNATURE of HOD/ Coordinator</strong><br>
Rajan Poudel<br>
Faculty Member<br>
Department of Computer Application<br>
National College of Computer Studies<br>
Paknajol, Kathmandu

<br>
<strong>SIGNATURE of Internal Examiner</strong><br>
<strong>SIGNATURE of External Examiner</strong>

---

## ACKNOWLEDGEMENT

The completion of **“Streamify: A Real-Time Language Exchange and Communication Platform”** represents a significant technical milestone in my academic journey. This project was a rigorous solo endeavor that required a deep-dive into the complexities of real-time web architectures and peer-to-peer communication.

I would like to acknowledge the invaluable assistance provided by modern AI-assisted development tools, specifically **Cursor and Claude**, which served as advanced pair-programming partners and helped streamline the architectural implementation of complex modules. This synergy between human logic and AI assistance was instrumental in the rapid prototyping and successful execution of the system.

I also want to thank the **National College of Computer Studies (NCCS)** and my supervisor, **Mr. Teksan Gharti Magar**, for providing the academic framework and guidance that allowed me to explore these advanced technologies. Finally, I am grateful for the wealth of open-source documentation and developer communities surrounding **WebRTC** and **Socket.io**, which provided the technical foundation necessary to bridge the gap between theory and real-time application.

**Prepared by**<br>
**Bishes Maharjan**<br>
Bachelors of Computer Application<br>
National College of Computer Studies

---

## ABSTRACT

Streamify is a real-time web-based platform designed to facilitate language exchange through seamless communication. Built on the modern industry-standard technologies including NestJS for the backend and Next.js for the frontend, the system allows users to find language partners based on their native and target languages. The application integrates real-time messaging using Socket.io and high-quality video calling via WebRTC, providing an immersive environment for practice. Security is ensured through JWT-based authentication and protected routes. The platform's intuitive dashboard allows users to manage friend requests, monitor online status, and engage in instant communication. Streamify aims to bridge the gap between language learners worldwide by providing a centralized, efficient, and user-friendly interface for practice and cultural exchange.

**Keywords**: Streamify, Real-Time Communication, Language Exchange, WebRTC, Socket.io, NestJS, Next.js, Peer-to-Peer Video, Online Learning.

---

## TABLE OF CONTENT

1. **CHAPTER 1: INTRODUCTION**
   - 1.1 Background
   - 1.2 Objective
   - 1.3 Scope and Limitations
2. **CHAPTER 2: SYSTEM ANALYSIS**
   - 2.1 Requirement Analysis
   - 2.2 Feasibility Study
3. **CHAPTER 3: SYSTEM DESIGN**
   - 3.1 System Architecture
   - 3.2 Diagrammatic Representation (Use Case, DFD, ERD)
   - 3.3 Database Schema
4. **CHAPTER 4: IMPLEMENTATION AND TESTING**
   - 4.1 Implementation Environment
   - 4.2 Testing
5. **CHAPTER 5: CONCLUSION AND FUTURE RECOMMENDATIONS**
   - 5.1 Lesson Learnt
   - 5.2 Conclusion
   - 5.3 Future Recommendations
6. **REFERENCES**
7. **APPENDICES**

---

## CHAPTER 1: INTRODUCTION

### 1.1 Background
In an increasingly globalized world, learning a second language has become essential for career and personal growth. However, many learners struggle due to a lack of practice partners. Traditional methods often lack the real-time interaction necessary for conversational fluency. Streamify addresses this by creating a dedicated platform where users can connect, chat, and video call in their target languages.

### 1.2 Objective
The primary objective of Streamify is to provide a real-time communication platform for language learners. Specific goals include:
- Implementing a robust authentication system using JSON Web Tokens.
- Developing a recommendation algorithm to match users based on native and learning language skills.
- Integrating real-time chat with features such as typing indicators and online status monitoring.
- Facilitating peer-to-peer video calls using WebRTC technologies.

### 1.3 Scope and Limitations
**Scope**:
- Secure user registration, login, and comprehensive profile management.
- Matching system for language partners based on language proficiency.
- Instant messaging with real-time feedback and friend management.
- High-quality video calling for face-to-face practice and interaction.

**Limitations**:
- Requires stable internet connectivity for optimal video call performance.
- Current version focuses primarily on web users; no dedicated mobile application.
- Limited to peer-to-peer calls without multi-party conference support in the current version.

---

## CHAPTER 2: SYSTEM ANALYSIS

### 2.1 Requirement Analysis
#### Functional Requirements:
- **User Registration and Login**: The system allows users to create accounts by providing necessary personal information and to log in using valid credentials. This ensures secure access and user authentication.
- **User Profile Management**: Users can manage their profiles, including language preferences and availability, to facilitate effective language matching.
- **Real-Time Text Communication**: The system enables users to exchange messages instantly through real-time text chat, allowing continuous conversational practice.
- **Video Calling Functionality**: Users can initiate and participate in one-on-one video calls for live language practice and interactive learning.
- **Session Management**: The platform manages active communication sessions, including initiating, maintaining, and terminating chat and video sessions.
- **Notification System**: Users receive notifications related to connection requests, session initiation, and communication updates.

### 2.2 Feasibility Study
- **Technical Feasibility**: Using NestJS for the backend and Next.js for the frontend ensures high performance and maintainability. Socket.io and WebRTC are industry standards for real-time communication.
- **Operational Feasibility**: The user interface is designed to be intuitive and accessible for learners of all backgrounds.
- **Economic Feasibility**: Developed using robust open-source tools, minimizing initial infrastructure costs.

---

## CHAPTER 3: SYSTEM DESIGN

### 3.1 System Architecture
Streamify follows a client-server architecture with real-time bidirectional communication.

```mermaid
graph TD
    User((User)) <--> Frontend[Next.js Frontend]
    Frontend <--> Backend[NestJS Backend]
    Backend <--> DB[(MongoDB)]
    Frontend <--> Socket[Socket.io Server]
    Frontend <--> WebRTC[Peer-to-Peer Connection]
```

### 3.2 Diagrammatic Representation

#### Use Case Diagram
![Streamify Use Case Diagram](file:///Users/bishesmaharjan/Desktop/Streamify(clz-project)/appendices/usecase_diagram.png)

#### Data Flow Diagram (Level 0)
```mermaid
graph LR
    User -->|Input Data| Streamify[Streamify System]
    Streamify -->|Response/Data| User
    Streamify <-->|Query/Storage| DB[(Database)]
```

#### ER-Diagram
```mermaid
erDiagram
    USER ||--o{ CHAT : participates
    USER ||--o{ MESSAGE : sends
    USER ||--o{ FRIENDSHIP : has
    MESSAGE }|--|| CHAT : belongs_to
```

---

## CHAPTER 4: IMPLEMENTATION AND TESTING

### 4.1 Implementation Environment
- **Backend**: NestJS, Mongoose, Socket.io, Winston.
- **Frontend**: Next.js, Tailwind CSS, TanStack Query, Lucide Icons.
- **Tools**: VS Code, MongoDB Compass, Postman.

### 4.2 Testing
#### 4.2.1 Unit Testing
| S.No | Test Case | Steps | Expected Result | Status |
|---|---|---|---|---|
| 1 | Login | Enter valid email and password. | Successful redirection to home page. | Pass |
| 2 | Registration | Fill out registration with unique details. | User account created and logged in. | Pass |
| 3 | Chat | Type and send a message. | Message delivered and visible instantly. | Pass |

#### 4.2.2 System Testing
| S.No | Test Case | Steps | Expected Result | Status |
|---|---|---|---|---|
| 1 | User Integration | Register -> Login -> Edit Profile. | Profile changes persisted and correctly shown. | Pass |
| 2 | Video Call | Start call with a friend. | WebRTC stream successfully established. | Pass |
| 3 | Matching Logic | Search by native language filter. | Relevant users displayed accurately. | Pass |

---

## CHAPTER 5: CONCLUSION AND FUTURE RECOMMENDATIONS

### 5.1 Lesson Learnt
- Mastered complex WebRTC signaling flows and ICE candidate orchestration.
- Gained deep insights into real-time state management using React and Socket.io.
- Improved skills in architecting scalable and secure RESTful and WebSocket-based backends.

### 5.2 Conclusion
Streamify successfully provides a robust and centralized platform for language exchange. By leveraging modern real-time technologies, it overcomes the barriers of traditional language learning and fosters a global community of learners.

### 5.3 Future Recommendations
- Integration of AI-driven language assessment and matching.
- Expansion into native mobile applications for iOS and Android.
- Implementation of multi-user conversation rooms and virtual classrooms.

---

## REFERENCES
1. NestJS Documentation: https://docs.nestjs.com
2. Next.js Documentation: https://nextjs.org
3. WebRTC API Documentation: https://developer.mozilla.org
4. Socket.io Documentation: https://socket.io

---

## APPENDICES

### UI Gallery
*(The following are mockups representing the system interfaces)*

#### 1. Login Page
![Streamify Login Interface](file:///Users/bishesmaharjan/Desktop/Streamify(clz-project)/appendices/login_page.png)

#### 2. User Home Page
![Streamify Dashboard](file:///Users/bishesmaharjan/Desktop/Streamify(clz-project)/appendices/home_page.png)

#### 3. Real-Time Chat
![Streamify Chat Window](file:///Users/bishesmaharjan/Desktop/Streamify(clz-project)/appendices/chat_window.png)

#### 4. Video Communication
![Streamify Video Call](file:///Users/bishesmaharjan/Desktop/Streamify(clz-project)/appendices/video_call.png)
