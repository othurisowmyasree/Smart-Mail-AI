from summarizer import summarize_email

email = """
Dear Customer,

Your Amazon order has been shipped successfully.
Expected delivery: Tomorrow.

Track your package using the Amazon app.

Thank you for shopping with us.
"""

print("\nSummary:\n")
print(summarize_email(email))