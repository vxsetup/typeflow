export const pythonSnippets = [
    `def fibonacci(n: int) -> int:
    if n <= 1:
        return n
    return fibonacci(n - 1) + fibonacci(n - 2)`,
    `class Animal:
    def __init__(self, name: str, sound: str):
        self.name = name
        self.sound = sound

    def make_sound(self) -> str:
        return f"{self.name} says {self.sound}"`,
    `from typing import List, Optional

def find_max(numbers: List[int]) -> Optional[int]:
    if not numbers:
        return None
    return max(numbers)`,
    `async def fetch_data(url: str) -> dict:
    async with aiohttp.ClientSession() as session:
        async with session.get(url) as response:
            return await response.json()`,
    `with open('data.txt', 'r') as file:
    lines = file.readlines()
    for line in lines:
        print(line.strip())`,
    `try:
    result = 10 / 0
except ZeroDivisionError as e:
    print(f"Error: {e}")
finally:
    print("Cleanup completed")`
];
