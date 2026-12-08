# User stories

1. As a player, I want to sign in/register on the main page, so that i can connect and see information about my account
    - After sing-in/register player can see their list of session, invitations to game
    - Player can see/edit their information in profile
    - Player can't change account to GM
2. As a GM, I want to sign in/register on the main page, so that i can invite another player to game, and manipulate my
   sessions
    - After sing-in/register GM can see a list of sessions
    - GM after creating session has a link to session and can invite another player to session
    - GM can write short notes about created session, short rules
    - GM can't change account to player
3. As a player, I want to connect to session by link from GM, or by list of sessions if they are available, so that i
   can choose what a game a played
    - After being invited, a player can join by link from GM
    - After joining, the session is added to their list
4. As a player, I want to send a messages to the room chat, so that I can talk to the GM and other players without
   leaving
   the game.
    - All participants in the room see new messages instantly.
    - Players who join later see the chat history.
5. As a GM, I want to send a message directly to player by in-game chat, so that i can send a private message about the
   in-game situations
    - Other player in session can't see it
6. As a GM, I want to set the turn order for dice rolls by player, so that i can prepare in-game battles or stories
    - GM can choose order to roll dice by rules of game and set it to order in session or part of session
    - GM can change order to roll dice
    - GM can roll the dice when it needs
    - Players can view the roll result by GM
    - Rolling the dice realized on server
    - Dice can be d10 or d6
7. As a player, I want to roll the dice, so that i can interact as my character
    - When it's your turn to roll dice there is a button to roll dice, and it becomes active
    - Other players also see yours roll result
    - Rolling the dice realized on server
    - Dice can be d10 or d6
8. As a GM, I want to create new session, so that I can create another game, without deleting current
    - GM can create a lot of session
    - GM see all of the sessions in list of sessions
9. As a GM, I want to delete session from list, so that I can clear unused session
    - GM can delete session from list
    - Another players who joined in session - receive message that session is deleted by GM
10. Aa a GM, I want to continue a previous session, so that I can save all information about session and played later
    - All data of session should save
    - Saving state is an automatic process on server

# Out of scope

1. As a GM you can create a character with player, after creating player when player login into their account, they can
   edit their information about character
2. As a player you can edit name, avatar, information about their character
3. In-game as a GM you can choose a image of map and this map can see all players in session.
    - Image of map translate into 3D object, that sliced on cubes, and you can create blocks with texturing it
4. Video chat up to 5 person with name of character and positioning
6. AI generated scenario for quick game or demo, AI should receive a short info about setting of world, players and
   should Play as a GM
