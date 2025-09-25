mode = input("Type 'e' to encrypt or 'd' to decrypt: ").lower()
text = input("Enter your message: ")
shift = int(input("Enter shift number (1-25): "))
def caesar_cipher(text, shift, mode):
    result = ""
    if mode == 'd':
        shift = -shift
    for char in text:
        if char.isalpha():
            ascii_offset = ord('A') if char.isupper() else ord('a')
            shifted = ((ord(char) - ascii_offset + shift) % 26) + ascii_offset
            result += chr(shifted)
        else:
            result += char
    return result

output = caesar_cipher(text, shift, mode)
print("Result:", output)
