import json
from statistics import mean

TICKETS = [
    {"id": "T-101", "priority": "P1", "response_minutes": 14, "resolved": True},
    {"id": "T-102", "priority": "P2", "response_minutes": 29, "resolved": True},
    {"id": "T-103", "priority": "P1", "response_minutes": 18, "resolved": False},
    {"id": "T-104", "priority": "P3", "response_minutes": 45, "resolved": True},
]


def build_metrics(tickets: list[dict]) -> dict:
    avg_response = round(mean(ticket["response_minutes"] for ticket in tickets), 1)
    resolved_rate = round(sum(1 for ticket in tickets if ticket["resolved"]) / len(tickets) * 100, 1)
    open_p1 = sum(1 for ticket in tickets if ticket["priority"] == "P1" and not ticket["resolved"])
    return {
        "ticketCount": len(tickets),
        "averageResponseMinutes": avg_response,
        "resolvedRate": resolved_rate,
        "openP1Tickets": open_p1,
    }


if __name__ == "__main__":
    print(json.dumps(build_metrics(TICKETS), indent=2))
