
import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-support',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './support.component.html',
})
export class SupportComponent {
  frequency = signal<'one-time' | 'monthly'>('one-time');
  selectedAmount = signal<number>(25);
  customAmount = signal<string>('');
  paymentMethod = signal<'card' | 'paypal'>('card');
  
  presetAmounts = [10, 25, 50, 100, 250];

  selectFrequency(freq: 'one-time' | 'monthly') {
    this.frequency.set(freq);
  }

  selectAmount(amount: number) {
    this.selectedAmount.set(amount);
    this.customAmount.set('');
  }

  onCustomAmountChange() {
    this.selectedAmount.set(0); // Clear preset selection
  }

  selectPaymentMethod(method: 'card' | 'paypal') {
    this.paymentMethod.set(method);
  }

  processDonation() {
    const finalAmount = this.selectedAmount() || parseFloat(this.customAmount());
    
    if (!finalAmount || finalAmount <= 0) {
      alert('Please enter a valid donation amount.');
      return;
    }

    const freqText = this.frequency() === 'monthly' ? 'monthly' : 'one-time';
    alert(`Thank you for your generosity! Processing ${freqText} donation of $${finalAmount} via ${this.paymentMethod()}. (Simulation)`);
  }
}
