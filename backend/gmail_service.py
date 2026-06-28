from google.oauth2.credentials import Credentials
from googleapiclient.discovery import build

SCOPES = ["https://www.googleapis.com/auth/gmail.readonly"]


def get_emails():
    creds = Credentials.from_authorized_user_file(
        "token.json",
        SCOPES
    )

    service = build("gmail", "v1", credentials=creds)

    # Always fetch the latest emails
    results = service.users().messages().list(
        userId="me",
        labelIds=["INBOX"],
        maxResults=20
    ).execute()

    messages = results.get("messages", [])

    emails = []

    for message in messages:

        msg = service.users().messages().get(
            userId="me",
            id=message["id"],
            format="full"
        ).execute()

        subject = "No Subject"
        sender = "Unknown"
        date = ""

        headers = msg["payload"]["headers"]

        for header in headers:

            if header["name"] == "Subject":
                subject = header["value"]

            elif header["name"] == "From":
                sender = header["value"]

            elif header["name"] == "Date":
                date = header["value"]

        snippet = msg.get("snippet", "")

        emails.append({
            "id": message["id"],
            "subject": subject,
            "sender": sender,
            "date": date,
            "snippet": snippet
        })

    return emails