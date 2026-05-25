import redis
import json


redis_client = redis.Redis(
    host="localhost",
    port=6379,
    decode_responses=True
)


def cache_forecast(
    key,
    data
):

    redis_client.set(
        key,
        json.dumps(data)
    )


def get_cached_forecast(key):

    data = redis_client.get(key)

    if data:

        return json.loads(data)

    return None