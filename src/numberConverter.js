/**
 * NumberToWordsConverter - Converts numbers to English words
 * Supports numbers from -999,999,999 to 999,999,999
 */
class NumberToWordsConverter {
  /**
   * Convert a number to its English word representation
   * @param {number} number - The number to convert
   * @returns {string} The number in words
   */
  static convert(number) {
    // Handle zero
    if (number === 0) return "Zero";
    
    // Handle negative numbers
    if (number < 0) return "Negative " + this.convert(-number);
    
    let words = "";
    let remainingNumber = number;
    
    // Handle millions (1,000,000 - 999,999,999)
    if (remainingNumber >= 1000000) {
      const millions = Math.floor(remainingNumber / 1000000);
      words += this.convertHundreds(millions) + " Million";
      remainingNumber %= 1000000;
      
      if (remainingNumber > 0) {
        words += ", ";
      }
    }
    
    // Handle thousands (1,000 - 999,999)
    if (remainingNumber >= 1000) {
      const thousands = Math.floor(remainingNumber / 1000);
      words += this.convertHundreds(thousands) + " Thousand";
      remainingNumber %= 1000;
      
      if (remainingNumber > 0) {
        // Use "and" if what remains is less than 100
        words += remainingNumber < 100 ? " and " : ", ";
      }
    }
    
    // Handle hundreds (0-999)
    if (remainingNumber > 0) {
      words += this.convertHundreds(remainingNumber);
    }
    
    return words.trim();
  }
  
  /**
   * Convert numbers 0-999 to words
   * @param {number} number - Number between 0-999
   * @returns {string} The number in words
   */
  static convertHundreds(number) {
    if (number === 0) return "";
    
    let words = "";
    
    // Handle hundreds place (100-999)
    if (number >= 100) {
      const hundreds = Math.floor(number / 100);
      words += this.convertUnits(hundreds) + " Hundred";
      number %= 100;
      
      if (number > 0) {
        words += " and ";
      }
    }
    
    // Handle tens and units (0-99)
    if (number > 0) {
      if (number < 20) {
        // Handle special cases (10-19) and units (1-9)
        words += this.convertTeensAndUnits(number);
      } else {
        // Handle tens (20, 30, 40, etc.)
        const tens = Math.floor(number / 10);
        const units = number % 10;
        words += this.convertTens(tens);
        if (units > 0) {
          words += "-" + this.convertUnits(units);
        }
      }
    }
    
    return words;
  }
  
  /**
   * Convert numbers 1-19
   * @param {number} number - Number between 1-19
   * @returns {string} The number in words
   */
  static convertTeensAndUnits(number) {
    const teensAndUnits = [
      "", "One", "Two", "Three", "Four", "Five", "Six", "Seven", 
      "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen", 
      "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", 
      "Nineteen"
    ];
    return teensAndUnits[number];
  }
  
  /**
   * Convert units (1-9)
   * @param {number} number - Number between 1-9
   * @returns {string} The number in words
   */
  static convertUnits(number) {
    const units = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine"];
    return units[number];
  }
  
  /**
   * Convert tens (20, 30, 40, etc.)
   * @param {number} number - Tens digit (2-9)
   * @returns {string} The tens in words
   */
  static convertTens(number) {
    const tens = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];
    return tens[number];
  }
}

// This makes our class available to other files
module.exports = NumberToWordsConverter;