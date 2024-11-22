class WebSocketManager {
  constructor(url) {
    this.url = url;
    this.socket = null;
    this.subscribers = [];
    this.isConnected = false;
  }

  connect() {
    if (this.socket && this.isConnected) return;

    this.socket = new WebSocket(this.url);

    this.socket.onopen = () => {
      console.log("WebSocket connected");
      this.isConnected = true;
    };

    this.socket.onmessage = (event) => {
      const data = JSON.parse(event.data);
      this.subscribers.forEach((callback) => callback(data));
    };

    this.socket.onclose = () => {
      console.log("WebSocket disconnected, reconnecting...");
      this.isConnected = false;
      setTimeout(() => this.connect(), 1000); // Reconnect after 3 seconds
    };

    this.socket.onerror = (error) => {
      console.error("WebSocket error:", error);
    };
  }

  subscribe(callback) {
    this.subscribers.push(callback);
  }

  unsubscribe(callback) {
    this.subscribers = this.subscribers.filter((sub) => sub !== callback);
  }

  sendMessage(message) {
    if (this.isConnected && this.socket) {
      this.socket.send(JSON.stringify(message));
    } else {
      console.warn("WebSocket is not connected");
    }
  }
}

const webSocketManager = new WebSocketManager(
  "wss://neuronsoft.in/ws/watchlist/companyInfo/"
);
export default webSocketManager;
