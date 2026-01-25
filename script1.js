/**
 * The KeyPush Game - User Interaction Handler
 *
 * This script manages a simple keyboard pressing game with two modes:
 * - Solo Mode: Single player presses spacebar as many times as possible in 10 seconds
 * - Versus Mode: Two players compete by pressing their assigned keys (S and L)
 *
 * Global Variables:
 * - count: Number of spacebar presses in solo mode
 * - count1: Number of 'S' key presses for Player 1 in versus mode
 * - count2: Number of 'L' key presses for Player 2 in versus mode
 * - pseudolock: Prevents counting held keys in solo mode (must release and press again)
 * - pseudolock1: Prevents counting held 'S' key in versus mode
 * - pseudolock2: Prevents counting held 'L' key in versus mode
 */

// TODO : try to have a bit more modularity especially in the keypressing during the game //

/**
 * Handles the solo game mode where a single player presses the spacebar.
 *
 * This function:
 * - Initializes the score counter and pseudolock mechanism
 * - Displays the solo game interface with fade-in animation
 * - Sets up keyboard event listeners for spacebar (keyCode 0 or 32)
 * - Counts each distinct key press (holding the key doesn't increment the counter)
 * - Adds visual feedback with the 'active' class when key is pressed
 * - Runs the game for 10 seconds with a countdown timer
 * - Displays the final score with a congratulatory message
 *
 * The pseudolock variable ensures that holding down the spacebar only counts as one press.
 * The key must be released and pressed again to increment the counter.
 *
 * @global {number} count - Tracks the total number of spacebar presses
 * @global {number} pseudolock - Lock mechanism: 1 = key can be counted, 0 = key is held down
 */
var solo = function(){
	// Initialize game variables
	count = 0;               // Reset press counter
	pseudolock = 1;          // Set lock to "ready" state (1 = can count, 0 = key held)

	// Display solo game interface
	$('.solo').fadeIn(300);

	// Register keydown event: when spacebar is pressed
	$(window).keydown(function(e){
		if(e.keyCode === 0 || e.keyCode === 32){  // Spacebar key codes
			$('.toclick').addClass(" active ");     // Visual feedback: button appears pressed
			if (pseudolock === 1){                  // Only count if key was previously released
				pseudolock = 0;                     // Lock the counter (prevent counting while held)
				count = count +1;                   // Increment the press counter
			}
		}
	});

	// Register keyup event: when spacebar is released
	$(window).keyup(function(e){
		if(e.keyCode === 0 || e.keyCode === 32){  // Spacebar key codes
			$('.toclick').removeClass(" active ");  // Remove visual feedback
			pseudolock = 1;                         // Unlock counter (allow next press to be counted)
		}
	});

	// Start 10-second countdown timer displayed on screen
	countdown(10,$('.solo'),1000);

	// After 10.1 seconds, end the game and show results
	setTimeout(function(){
		$('.solo').fadeOut(200);  // Hide game interface
		setTimeout(function(){
			// Show "STOP!" message briefly
			$('.secondtlt').append('<p class="result">STOP!</p>');
			$('.result').delay(200).fadeOut(150);
			setTimeout(function(){
				// Display final score with humorous message
				$('.secondtlt').append('<p class="result">Congratulation !!! <br> you pressed the spacebar '+count+' times !! <br> <br> Now please do something more useful with your time');
			},400);
		},220);
	},10100);
}

/**
 * Handles the versus game mode where two players compete.
 *
 * This function:
 * - Initializes separate score counters for both players
 * - Displays the versus game interface with fade-in animation
 * - Sets up keyboard event listeners for both players:
 *   - Player 1: 'S' key (keyCode 83)
 *   - Player 2: 'L' key (keyCode 76)
 * - Counts each player's distinct key presses independently
 * - Provides visual feedback with the 'active' class when keys are pressed
 * - Runs the game for 10 seconds with a countdown timer
 * - Determines the winner and displays results with humorous messages
 *
 * The pseudolock mechanism works independently for each player to ensure
 * that holding down a key only counts as one press per key release cycle.
 *
 * @global {number} count1 - Tracks Player 1's 'S' key presses
 * @global {number} count2 - Tracks Player 2's 'L' key presses
 * @global {number} pseudolock1 - Lock for Player 1: 1 = can count, 0 = key held
 * @global {number} pseudolock2 - Lock for Player 2: 1 = can count, 0 = key held
 */
var versus = function(){
	// Initialize game variables for both players
	count1 = 0;              // Player 1 press counter
	count2 = 0;              // Player 2 press counter
	pseudolock1 = 1;         // Player 1 lock state
	pseudolock2 = 1;         // Player 2 lock state

	// Display versus game interface
	$('.versus').fadeIn(300);

	// ===== PLAYER 1 KEY HANDLERS (S key) =====

	// Player 1 keydown: when 'S' is pressed
	$(window).keydown(function(e){
		if(e.keyCode === 83){                      // 'S' key code
			$('.toclick1').addClass(" active ");   // Visual feedback for Player 1 button
			if (pseudolock1 === 1){                // Only count if key was previously released
				pseudolock1 = 0;                   // Lock Player 1's counter
				count1 = count1 +1;                // Increment Player 1's score
			}
		}
	});

	// Player 1 keyup: when 'S' is released
	$(window).keyup(function(e){
		if(e.keyCode === 83){                      // 'S' key code
			$('.toclick1').removeClass(" active ");// Remove visual feedback
			pseudolock1 = 1;                       // Unlock Player 1's counter
		}
	});

	// ===== PLAYER 2 KEY HANDLERS (L key) =====

	// Player 2 keydown: when 'L' is pressed
	$(window).keydown(function(e){
		if(e.keyCode === 76){                      // 'L' key code
			$('.toclick2').addClass(" active ");   // Visual feedback for Player 2 button
			if (pseudolock2 === 1){                // Only count if key was previously released
				pseudolock2 = 0;                   // Lock Player 2's counter
				count2 = count2 +1;                // Increment Player 2's score
			}
		}
	});

	// Player 2 keyup: when 'L' is released
	$(window).keyup(function(e){
		if(e.keyCode === 76){                      // 'L' key code
			$('.toclick2').removeClass(" active ");// Remove visual feedback
			pseudolock2 = 1;                       // Unlock Player 2's counter
		}
	});

	// ===== GAME COUNTDOWN AND RESULTS =====

	// Start 10-second countdown timer displayed on screen
	countdown(10,$('.versus'),1000);

	// After 10.1 seconds, end the game and show results
	setTimeout(function(){
		$('.versus').fadeOut(200);  // Hide game interface
		setTimeout(function(){
			// Show "STOP!" message briefly
			$('.secondtlt').append('<p class="result">STOP!</p>');
			$('.result').delay(200).fadeOut(150);
			setTimeout(function(){
				// Determine winner and display appropriate message
				if(count1 > count2){
					// Player 1 wins
					$('.secondtlt').append('<p class="result"> <br>Player 1, you pressed the S button '+count1+' times !! <br> YOU WON <br> <br>Player 2, you did '+count2+', do something else, nobody likes you </p>');
				}
				else if (count1 < count2 ) {
					// Player 2 wins
					$('.secondtlt').append('<p class="result"> <br>Player 2, you pressed the L button '+count2+' times !! <br> YOU WON <br> <br>Player 1, you did '+count1+', do something else, nobody likes you </p>');
				}
				else {
					// Draw - both players have same score (rare)
					$('.secondtlt').append('<p class="result"> <br>Player 1 and 2, you pressed your buttons '+count1+' times !! <br> DRAW <br> <br>Well it was very unlikely to happen, give yourselves a hug </p>');
				}
				},400);
		},220);
	},10100);
}

/**
 * Displays an animated countdown on the screen using recursion.
 *
 * This function creates a countdown display (e.g., 10, 9, 8, ..., 1) that appears
 * and fades out for each number. It uses recursive setTimeout calls to create
 * the timed sequence.
 *
 * How it works:
 * - Appends a div with the current count to the specified location
 * - The div fades in and then fades out over the specified time period
 * - Recursively calls itself with count-1 until count reaches 0
 * - Each number appears with a fade-in/fade-out animation
 *
 * @param {number} count - The current number to display (decrements with each recursive call)
 * @param {jQuery} location - The jQuery element where countdown numbers should be appended
 * @param {number} time - The duration in milliseconds for each countdown number display
 *
 * @example
 * // Display a countdown from 3 to 1 in the title area, 600ms per number
 * countdown(3, $('.secondtlt'), 600);
 */
var countdown = function(count,location,time){
	if (count === 0) {
		return;  // Base case: stop recursion when countdown reaches 0
	}
	// Schedule next countdown number after current one displays
	setTimeout(function(){
		countdown(count-1,location,time);  // Recursive call with decremented count
	}, time+30);
	// Display current countdown number
	location.append('<div class="temp">'+count+'</div>');
	// Fade out the number after displaying it
	$('.temp').delay(time/2-100).fadeOut(time/2+100);
} 

/**
 * Orchestrates the game start sequence with countdown and mode initialization.
 *
 * This function manages the transition from the start button to the actual game:
 * - Hides the start button
 * - Shows a 3-2-1 countdown
 * - Displays "Start!" message
 * - Launches the appropriate game mode (solo or versus)
 *
 * Timeline:
 * - 0ms: Hide start button
 * - 0-1900ms: Display countdown (3, 2, 1)
 * - 1900ms: Show "Start!" message
 * - 2250ms: Begin the selected game mode
 *
 * @param {number} choice - The game mode to start: 1 for solo mode, 2 for versus mode
 *
 * @example
 * // Start the solo game mode
 * game(1);
 *
 * @example
 * // Start the versus game mode
 * game(2);
 */
var game = function(choice){
	$('.start').fadeOut(0);  // Hide the start button immediately

	// Display 3-2-1 countdown (3 seconds, 600ms per number)
	countdown(3,$('.secondtlt'),600);

	// After countdown, show "Start!" message
	setTimeout(function(){
		$('.secondtlt').append('<div class="temp">Start !</div>');
		$('.temp').delay(100).fadeOut(200);  // Brief display then fade out
	}, 1900);

	// Launch the selected game mode after countdown completes
	setTimeout(function(){
		if (choice === 1){
			solo();     // Start solo mode
		}
		if (choice === 2){
			versus();   // Start versus mode
		}
	}, 2250);
}

/**
 * Sets up the UI for solo mode after player selection.
 *
 * This function:
 * - Hides the player selection buttons (1 Player / 2 Players)
 * - Displays "Solo Mode" as a subtitle under the main title
 * - Shows the "Start" button to begin the game
 *
 * Called when the user clicks the "1 Player" button on the main menu.
 *
 * @see main - The function that registers this as the click handler for the "1 Player" button
 */
var one = function(){
	$('.players').fadeOut(300);  // Hide player selection buttons
	setTimeout(function() {
		// Display solo mode title
		$('.title').append("<div class='secondtlt'> Solo Mode</div>");
		// Show the start button
		$('.start').fadeIn(200);
	}, 500);
}

/**
 * Sets up the UI for versus mode after player selection.
 *
 * This function:
 * - Hides the player selection buttons (1 Player / 2 Players)
 * - Displays "Versus Mode" as a subtitle under the main title
 * - Shows the "Start" button to begin the game
 *
 * Called when the user clicks the "2 Players" button on the main menu.
 *
 * @see main - The function that registers this as the click handler for the "2 Players" button
 */
var two = function(){
	$('.players').fadeOut(300);  // Hide player selection buttons
	setTimeout(function() {
		// Display versus mode title
		$('.title').append("<div class='secondtlt'> Versus Mode</div>");
		// Show the start button
		$('.start').fadeIn(200);
	}, 500);
}

/**
 * Initializes the main menu and registers all click event handlers.
 *
 * This is the entry point function that sets up the entire game interface.
 * It registers click handlers for:
 * - "1 Player" button: Sets choice to 1 and calls one() to show solo mode UI
 * - "2 Players" button: Sets choice to 2 and calls two() to show versus mode UI
 * - "Start" button: Calls game(choice) to begin the selected game mode
 *
 * The choice variable tracks which mode the user selected (1 = solo, 2 = versus).
 * This choice is passed to the game() function when the Start button is clicked.
 *
 * @see one - Solo mode UI setup function
 * @see two - Versus mode UI setup function
 * @see game - Game initialization function that uses the choice parameter
 */
var main = function(){
	var choice = 0;  // Track user's game mode selection (0 = none, 1 = solo, 2 = versus)

	// Register click handler for "1 Player" button
	$('.one').click(function(){
		one();        // Set up solo mode UI
		choice = 1;   // Set choice to solo mode
	});

	// Register click handler for "2 Players" button
	$('.two').click(function(){
		two();        // Set up versus mode UI
		choice = 2;   // Set choice to versus mode
	});

	// Register click handler for "Start" button
	$('.start').click(function(){
		game(choice);  // Start the game with the selected mode
	});
}

/**
 * jQuery document ready handler - executes main() when the DOM is fully loaded.
 * This ensures all HTML elements exist before JavaScript attempts to access them.
 */
$(document).ready(main); 
