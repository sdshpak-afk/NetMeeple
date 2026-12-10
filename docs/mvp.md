# MVP Scope

## Goal

A GM can create a game session, invite up to 5 players via a link, and play with them in real time:
an in-game chat and server-side dice rolls with a shared roll history.
Sessions are saved automatically, so the group can continue from where they stopped.

## Glossary

- **GM (Game Master)** — a user who creates and runs sessions.
- **Player** — a user who joins sessions created by a GM.
- **Session** — a game that a GM runs with up to 5 players. It is saved on the server and can be continued later.
- **Roll log** — the list of all dice rolls in a session.

**Decision: the role is tied to the account.** A user signs up either as a GM or as a player and can't switch roles.
This keeps permissions simple for the MVP. The trade-off: a person who wants to both run and play games needs two
accounts.

## User stories

1. As a player, I want to sign up or sign in on the main page, so that my sessions and invitations are available
   whenever I come back.
    - After signing in, a player sees their list of sessions and invitations to sessions.
    - A player can view and edit their profile information.
    - A player can't switch their account to the GM role.
2. As a GM, I want to sign up or sign in on the main page, so that I can invite players to my sessions and manage them.
    - After signing in, a GM sees their list of sessions.
    - After creating a session, the GM gets an invitation link and can invite players.
    - The GM can write short notes and rules for a session.
    - A GM can't switch their account to the player role.
3. As a player, I want to join a session via a link from the GM or from my list of sessions, so that I can choose which
   game to play.
    - After being invited, a player can join via the GM's link.
    - After joining, the session is added to the player's list of sessions.
    - A session can have up to 5 players. When it is full, the invitation link shows an error.
4. As a player, I want to send messages to the session chat, so that I can talk to the GM and other players without
   leaving the game.
    - All participants in the session see new messages instantly.
    - Players who join later see the chat history.
5. As a GM, I want to send a private message to a player in the in-game chat, so that I can share in-game information
   with that player only.
    - Other players in the session can't see it.
6. As a GM, I want to set the turn order for dice rolls, so that I can run battles and story scenes.
    - The GM sets the turn order according to the game rules, for a whole session or part of it.
    - The GM can change the turn order.
    - The GM can roll dice at any time.
    - All rolls are public: players see the GM's roll results.
    - Dice are rolled on the server.
    - Supported dice: d10 and d6.
7. As a player, I want to roll dice, so that I can act as my character.
    - When it's the player's turn, the "Roll" button becomes active.
    - Other players see the player's roll result.
    - Dice are rolled on the server.
    - Supported dice: d10 and d6.
8. As a participant, I want to see the roll log, so that everyone can check past results and trust that they weren't
   faked.
    - Each entry shows who rolled, which dice, the result, and the time.
    - New rolls appear in the log for all participants instantly.
    - Players who join later see the full roll log.
9. As a GM, I want to create a new session, so that I can start another game without deleting the current one.
    - A GM can create multiple sessions.
    - A GM sees all their sessions in their list of sessions.
10. As a GM, I want to delete a session from my list, so that I can remove sessions I no longer use.
    - The GM can delete a session from the list.
    - The deleted session disappears from the players' lists of sessions.
11. As a GM, I want to continue a previous session, so that we can play later without losing any information.
    - The server saves the session state automatically.
    - The saved state includes the chat history (including private messages), the roll log, the turn order, and
      the GM's notes and rules.

## Out of scope for MVP

1. **Characters** — the GM creates a character together with a player, and the player edits its name, avatar, and
   background.
   - _Why:_ character sheets need form validation and file uploads; planned for stage 2.
2. **Maps** — the GM chooses a map image, and all players in the session see it. Later, the map becomes a 3D voxel
   map where the GM can add blocks and apply textures.
   - _Why:_ a real-time map is a separate large feature; planned for stage 3 (2D) and stage 5 (3D).
3. **Video chat** — video for up to 6 participants, showing character names.
   - _Why:_ players use Discord for now; planned for stage 4.
4. **AI-generated scenarios** — the AI receives a short description of the setting and the players, and plays as
   the GM.
   - _Why:_ depends on characters and maps; planned for stages 3.5 and 7.
5. **Demo mode** — a guest joins a demo session without signing up.
   - _Why:_ it is useful only when there is a public deployment to show.
6. **Hidden GM rolls** — rolls that only the GM can see.
   - _Why:_ all rolls are public in the MVP to keep the roll logic simple.
7. **Notifications** — for example, telling players that a session was deleted.
   - _Why:_ needs a separate notification system that the MVP doesn't need.
8. **Official Cyberpunk RED content** — rulebook texts, art, and lore.
   - _Why:_ they are copyrighted by R. Talsorian Games. The project implements game mechanics only; the GM enters
     their own content.
