import pyautogui
import time
import math

# Duration for which the cursor should move (in seconds)
duration = 60 * 120  # 30 minutes

# Time interval between movements (in seconds)
interval = 1

# Starting time
start_time = time.time()

while time.time() - start_time < duration:
    # Calculate the new x and y position
    x = 100 * math.cos(time.time())
    y = 100 * math.sin(time.time())

    # Move the cursor relative to its current position
    pyautogui.moveRel(x, y)

    # Pause for the interval duration
    time.sleep(interval)