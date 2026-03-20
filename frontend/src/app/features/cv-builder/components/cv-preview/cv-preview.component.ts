import { Component, ElementRef, Input, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GeneratedCvResponse } from '../../models/cv.model';

@Component({
  selector: 'app-cv-preview',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cv-preview.component.html',
  styleUrl: './cv-preview.component.css',
})
export class CvPreviewComponent {
  @Input() cvData: GeneratedCvResponse | null = null;
  @ViewChild('pdfContent') pdfContent!: ElementRef<HTMLDivElement>;
}