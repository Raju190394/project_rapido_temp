import { io } from "socket.io-client";

const SOCKET_URL = "http://your-server-ip:5000";

class SocketService {
    socket = null;

    initialize(token) {
        this.socket = io(SOCKET_URL, {
            auth: { token }
        });

        this.socket.on("connect", () => {
            console.log("Connected to socket server");
        });

        this.socket.on("disconnect", () => {
            console.log("Disconnected from socket server");
        });

        this.socket.on("connect_error", (err) => {
            console.log("Socket Connection Error:", err.message);
        });
    }

    emit(event, data) {
        this.socket.emit(event, data);
    }

    on(event, callback) {
        this.socket.on(event, callback);
    }

    off(event) {
        this.socket.off(event);
    }

    disconnect() {
        if (this.socket) {
            this.socket.disconnect();
        }
    }
}

const socketService = new SocketService();
export default socketService;
