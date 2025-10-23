# Seesaw Simulator

An interactive seesaw simulation built using HTML, CSS, and JavaScript. This project demonstrates physics-based interaction, DOM manipulation, and CSS animations.

---

## Features

- Place weights on a seesaw plank by clicking on it.
- Each weight is randomly generated between 1kg and 10kg.
- The plank tilts based on torque differences between left and right sides.
- Displays left weight, right weight, and current tilt angle.
- Reset button to clear all weights and reset the plank.
- Weight preview follows the mouse pointer for placement guidance.
- Dark mode styling using CSS variables.

---

## Thought Process and Design Decisions

1. **Seesaw Mechanics**  
   I modeled the seesaw behavior based on torque calculation:  
   \[
   \text{Torque} = \text{Weight} \times \text{Distance from pivot}
   \]  
   The tilt angle is proportional to the difference in torques, with limits set to ±30° for realism.

2. **DOM Structure**  
   I decided to keep the plank, pivot, and weights as separate elements. This allowed easy creation, positioning, and removal of weights dynamically.

3. **CSS Variables & Dark Mode**  
   Initially, I defined color variables for light mode. For dark mode, I simply overrode the same variables. This made theme switching simple without changing HTML or JS.

4. **Weight Preview**  
   To improve UX, I added a mouse-following preview element showing where the next weight would drop.

---

## Trade-offs and Limitations

- **Physics Accuracy:** The seesaw physics is simplified. Torque is calculated linearly and does not account for weight stacking or realistic plank flexibility.  
- **Fixed Pivot:** The pivot is hardcoded at the center of the plank. Dynamic pivot positioning would require additional logic.  
- **Animations:** Weight drop animation is simplistic; no physics engine is used.  
- **Random Weights Only:** Currently, weights are generated randomly. No manual input or drag-and-drop is implemented.  

---

## AI Assistance

- The initial bug-fixing and logic explanations for torque, tilt angle, and DOM updates were assisted by ChatGPT.  
- CSS dark mode guidance and variable usage were discussed and refined with AI input.  

All other design decisions, code structure, and feature implementations were made manually.

---

## Installation

1. Clone the repository:

```bash
git clone https://github.com/username/seesaw-simulator.git
```

2. Open `index.html` in a browser. No build steps required.

---

## Usage

1. Hover over the seesaw to see a weight preview.
2. Click on the plank to place a randomly generated weight.
3. The left and right weights, as well as the tilt angle, update automatically.
4. Press the "Reset" button to remove all weights and reset the seesaw.

---

## File Structure

```
.
├── index.html        # Main HTML page
├── style.css         # Styling (dark mode enabled)
├── script.js         # JavaScript logic
└── README.md         # Project documentation
```

---

## Author

Yasemin Serdengeçti
