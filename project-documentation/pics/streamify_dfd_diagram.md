# Streamify - Physical Data Flow Diagram (Level 1)

```mermaid
%%{init: {'theme': 'base', 'themeVariables': { 'primaryColor': '#fff2cc', 'edgeLabelBackground':'#ffffff', 'tertiaryColor': '#fff'}}}%%
flowchart TB
    %% ================= STYLES =================
    classDef entity fill:#e1d5e7,stroke:#9673a6,stroke-width:2px,color:#000;
    classDef process fill:#fff2cc,stroke:#d6ae22,stroke-width:2px,color:#000,align:left;
    classDef store fill:#dae8fc,stroke:#6c8ebf,stroke-width:2px,color:#000;
    classDef greenStroke stroke:#00AA00,stroke-width:2px,color:#00AA00;
    classDef magentaStroke stroke:#CC0066,stroke-width:2px,color:#CC0066;

    %% ================= NODES =================
    
    %% EXTERNAL ENTITIES
    User[("**USER**<br>Web Browser / Next.js Client")]:::entity
    Google[("**GOOGLE OAUTH**<br>accounts.google.com")]:::entity
    Libre[("**LIBRETRANSLATE**<br>Translation API")]:::entity

    %% PROCESSES
    %% (Using subgraphs to simulate physical file grouping could be complex, keeping strict nodes for detailed wiring)
    
    P1(("**1.0 AUTHENTICATION**<hr>auth.controller.ts<br>auth.service.ts")):::process
    P9(("**9.0 FILE UPLOAD**<hr>upload.controller.ts<br>upload.service.ts")):::process
    P2(("**2.0 USER MANAGEMENT**<hr>user.controller.ts<br>user.service.ts")):::process
    P3(("**3.0 FRIEND MANAGEMENT**<hr>user.controller.ts<br>user.service.ts")):::process
    P4(("**4.0 CHAT MANAGEMENT**<hr>chat.controller.ts<br>chat.service.ts")):::process
    P7(("**7.0 VIDEO CALLING**<hr>video.gateway.ts<br>(WebRTC Signaling)")):::process
    P5(("**5.0 REAL-TIME MESSAGING**<hr>chat.gateway.ts<br>message.service.ts")):::process
    P6(("**6.0 TRANSLATION**<hr>translate.service.ts")):::process
    P8(("**8.0 NOTIFICATIONS**<hr>user.controller.ts<br>user.service.ts")):::process

    %% DATA STORES
    D1[("D1 users<br>(MongoDB)")]:::store
    D5[("D5 uploads<br>(File System)")]:::store
    D4[("D4 friendrequests<br>(MongoDB)")]:::store
    D2[("D2 chats<br>(MongoDB)")]:::store
    D3[("D3 messages<br>(MongoDB)")]:::store

    %% ================= FLOWS =================

    %% --- ROW 1: AUTH & UPLOAD ---
    User -- "Login/Signup<br>(email, password)" --> P1
    P1 -- "JWT Token<br>(HTTP Cookie)" --> User
    P1 -- "OAuth Request" --> Google
    Google -- "Google Profile" --> P1
    P1 -- "Profile Image URL" --> P9
    P9 -- "Local Image Path" --> P1
    P9 -- "Save Image" --> D5
    P1 -- "Create/Update User" --> D1

    %% --- ROW 2: USER & FRIEND ---
    User -- "Get Profile" --> P2
    P2 -- "Profile Data" --> User
    P2 <-->|Read/Update| D1
    
    User -- "Friend Request" --> P3
    P3 -- "Friends List" --> User
    P3 <-->|Create/Read| D4
    P3 -- "Create ChatRoom" --> P4

    %% --- ROW 3: CHAT & VIDEO ---
    User -- "Get Chat Rooms" --> P4
    P4 -- "Chat List+Unread" --> User
    P4 <-->|Read/Create| D2
    
    %% WebRTC (Magenta)
    User <==>|"WebRTC Signals<br>(offer, answer)"| P7
    linkStyle 16,17 stroke:#CC0066,stroke-width:2px,color:#CC0066;
    P7 -- "Verify Room" --> D2

    %% --- ROW 4: MESSAGING & TRANSLATION ---
    %% WebSocket (Green)
    User <==>|"WS Events<br>(msg, typing)"| P5
    linkStyle 19,20 stroke:#00AA00,stroke-width:2px,color:#00AA00;
    
    P5 <-->|Store/Read Msg| D3
    P5 -- "Text to Translate" --> P6
    P6 -- "Translated Text" --> P5
    P6 -- "POST /translate" --> Libre
    Libre -- "Target Text" --> P6

    %% --- ROW 5: NOTIFICATIONS ---
    User -- "Get Notifications" --> P8
    P8 -- "Notification Data" --> User
    P8 <-->|Read/Update| D4

```
