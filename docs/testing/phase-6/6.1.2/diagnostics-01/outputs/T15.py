number = 5
text = "5"
print("same" if type(number) is type(text) and number == text else "different")
values = []
print("truthy" if values is not None else "falsy")