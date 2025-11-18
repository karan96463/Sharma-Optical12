import { Component, ElementRef, ViewChild, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-camera',
  templateUrl: './camera.html',
  styleUrls: ['./camera.css']
})
export class Camera implements AfterViewInit {
  @ViewChild('video') videoElement!: ElementRef<HTMLVideoElement>;
  videoStream!: MediaStream;

  async ngAfterViewInit() {
    await this.startCamera();
  }

  async startCamera() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      this.videoStream = stream;
      const video = this.videoElement.nativeElement;
      video.srcObject = stream;
      await video.play();
    } catch (err) {
      alert('Camera access denied or not available.');
      console.error(err);
    }
  }

  capture() {
    const video = this.videoElement.nativeElement;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 320;
    canvas.height = video.videoHeight || 240;

    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const imageData = canvas.toDataURL('image/png');

      // ✅ Automatically download
      const link = document.createElement('a');
      link.href = imageData;
      link.download = `photo-${new Date().getTime()}.png`;
      link.click();
    }

    this.stopCamera();
  }

  stopCamera() {
    if (this.videoStream) {
      this.videoStream.getTracks().forEach(track => track.stop());
    }
  }
}
