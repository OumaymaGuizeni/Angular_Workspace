import { Component } from "@angular/core";


@Component({
  selector: "app-server",
  templateUrl: "./server.component.html",
  styleUrls: ["./server.component.css"]
})
export class ServerComponent {
  ServerId: number = 10;
  ServerStatus: string = "Offline";
  ServercreationStatus: boolean = false;
  ServerCreation: string = "No Server Created";
  ServerName: string = '';

  getServerStatus() {
    return this.ServerStatus;
  }

  onCreateServer() {
    this.ServercreationStatus = true;
    this.ServerCreation = "Server was created!";
    this.ServerStatus = "Online";
  }
}
