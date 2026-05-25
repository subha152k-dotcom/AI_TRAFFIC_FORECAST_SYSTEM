from datetime import datetime


api_logs = []


def save_api_log(
    endpoint,
    status
):

    api_logs.append({
        "endpoint": endpoint,
        "status": status,
        "time": str(datetime.now())
    })


def get_api_logs():

    return api_logs