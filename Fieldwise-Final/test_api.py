from unittest.mock import patch
import numpy as np
from fastapi.testclient import TestClient
import server

def fixture(texts):
    return np.array([[1,0] if "blue" in t else [0,1] for t in texts],dtype=np.float32)

client=TestClient(server.app)
with patch.object(server,"embed",fixture):
    assert client.post("/api/index",json={"source":"a","pages":["red","blue"]}).json()['indexed']==2
    assert client.post("/api/ask",json={"question":"blue"}).json()["sources"][0]["page"]==2
    assert client.delete("/api/index").json()["cleared"]
    assert client.post("/api/ask",json={"question":"blue"}).json()["sources"]==[]
    assert client.post("/api/index",json={"source":"a","pages":[" "]}).status_code==422
    assert client.get("/").status_code==200
print("6 backend checks passed using fixture vectors")
