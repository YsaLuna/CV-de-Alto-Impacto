import { Component, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

import { CvService } from '../../../../core/services/cv.service';
import { CvPreviewComponent } from '../../components/cv-preview/cv-preview.component';
import { GeneratedCvResponse } from '../../models/cv.model';

@Component({
  selector: 'app-cv-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, CvPreviewComponent],
  templateUrl: './cv-form.component.html',
  styleUrl: './cv-form.component.css',
})
export class CvFormComponent {
  private fb = inject(FormBuilder);
  private cvService = inject(CvService);

  @ViewChild(CvPreviewComponent) previewComponent?: CvPreviewComponent;

  loading = false;
  downloading = false;
  submitted = false;
  generatedCv: GeneratedCvResponse | null = null;

  cvForm = this.fb.group({
    fullName: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.minLength(7)]],
    city: ['', [Validators.required]],
    professionalTitle: ['', [Validators.required]],
    yearsOfExperience: ['', [Validators.required]],
    summary: [''],
    experience: ['', [Validators.required, Validators.minLength(20)]],
    education: ['', [Validators.required, Validators.minLength(10)]],
    technicalSkills: ['', [Validators.required, Validators.minLength(5)]],
    softSkills: ['', [Validators.required, Validators.minLength(5)]],
    languages: ['', [Validators.required]],
    certifications: [''],
    projects: [''],
    interests: [''],
  });

  onSubmit(): void {
    this.submitted = true;

    if (this.cvForm.invalid) {
      this.cvForm.markAllAsTouched();
      return;
    }

    this.loading = true;

    const payload = this.cvForm.getRawValue() as {
      fullName: string;
      email: string;
      phone: string;
      city: string;
      professionalTitle: string;
      yearsOfExperience: string;
      summary: string;
      experience: string;
      education: string;
      technicalSkills: string;
      softSkills: string;
      languages: string;
      certifications: string;
      projects: string;
      interests: string;
    };

    this.cvService.generateCv(payload).subscribe({
      next: (response) => {
        this.generatedCv = response;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error al generar CV:', error);
        alert('Ocurrió un error al generar el CV.');
        this.loading = false;
      },
    });
  }

  async downloadPdf(): Promise<void> {
    if (!this.previewComponent?.pdfContent?.nativeElement || !this.generatedCv) {
      alert('Primero genera un CV antes de descargar el PDF.');
      return;
    }

    try {
      this.downloading = true;

      const element = this.previewComponent.pdfContent.nativeElement;
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');

      const pdfWidth = 210;
      const pageHeight = 297;
      const margin = 10;
      const usableWidth = pdfWidth - margin * 2;

      const imgWidth = usableWidth;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      let heightLeft = imgHeight;
      let position = margin;

      pdf.addImage(imgData, 'PNG', margin, position, imgWidth, imgHeight);
      heightLeft -= (pageHeight - margin * 2);

      while (heightLeft > 0) {
        position = -(imgHeight - heightLeft) + margin;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', margin, position, imgWidth, imgHeight);
        heightLeft -= (pageHeight - margin * 2);
      }

      const fileName =
        (this.generatedCv.content.fullName || 'cv').replace(/\s+/g, '_') + '.pdf';

      pdf.save(fileName);
    } catch (error) {
      console.error('Error al descargar PDF:', error);
      alert('No se pudo generar el PDF.');
    } finally {
      this.downloading = false;
    }
  }

  fieldInvalid(fieldName: string): boolean {
    const field = this.cvForm.get(fieldName);
    return !!field && field.invalid && (field.touched || this.submitted);
  }
}