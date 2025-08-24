function ConvertHandler() {
  

  //#region numFinder
  this.numFinder = function(input) {
    let result;
    
    //extract the number from the input
    const wholeNum = input.match(/^(\d+)/);
    const fraction = input.match(/(\d+)\/(\d+)/);
    const decimal = input.match(/(\d+)\.(\d+)/);
    const decimalStart = input.match(/^\.(\d+)/);
    const mixed = input.match(/(\d+)\s(\d+)\/(\d+)/);

    if (mixed) {
      //return mixed
      return input.substring(0, input.indexOf(mixed[0]) + mixed[0].length);
    }
    if (decimal) {
      //return decimal
      return input.substring(0, input.indexOf(decimal[0]) + decimal[0].length);
    }
    if (decimalStart) {
      //return decimal
      return input.substring(0, input.indexOf(decimalStart[0]) + decimalStart[0].length);
    }
    if (fraction) {
      //return fraction
      return input.substring(0, input.indexOf(fraction[0]) + fraction[0].length);
    }
    if (wholeNum) {
      //return wholeNum
      return input.substring(0, input.indexOf(wholeNum[0]) + wholeNum[0].length);
    }
    return undefined;
  };
  //#endregion

  //#region getNum
  this.getNum = function(input) {
    let result;

    // Error handle a double fraction (e.g., "3/2/3kg" is invalid)
    // A valid fraction should only have one "/"
    if (input.split('/').length > 2) {
      result = `Invalid input: double fraction detected in "${input}"`;
      // Return undefined or a specific error value to indicate invalid input
      return undefined;
    }
    
    // Get the number portion string from numFinder
    let numParse = this.numFinder(input);

    // If numFinder returns undefined or null, default to 1 (per spec).
    if (!numParse) {
      result = 1;
    } else {
      //parse the number string
      if (numParse.includes('/')) {
        if (numParse.includes(' ')) {
          //mixed num
          const parts = numParse.split(' ');
          const fractionParts = parts[1].split('/');
          
          result = parseFloat(parts[0]) + parseFloat(fractionParts[0]) / parseFloat(fractionParts[1]);
        } else {
          //simple fraction
          const parts = numParse.split('/');
          // JavaScript knows what parseFloat is because it's a built-in global function.
          // You don't need to import or define it—it's always available in any JS environment.
          // Example: parseFloat("3.14") returns 3.14 as a number.
          result = parseFloat(parts[0]) / parseFloat(parts[1]);
        }
      } else if (numParse.includes('.')) {
        //decimal
        result = parseFloat(numParse);
      } else {
        //whole number
        result = parseFloat(numParse);
      }
    }
    //limit the result to 5 decimal places
    if (result !== undefined) {
      result = parseFloat(result.toFixed(5));
    }

    return result;
  };
  //#endregion

  //#region getUnit
  this.getUnit = function(input) {
    let result;

    //handle errors
    if (input === undefined || input === null || input === '') {
      result = 'getUnit: invalid input - input is undefined, null, or empty';
      return { isValid: false, error: 'Input is undefined, null, or empty' };
    }
    if (typeof input !== 'string') {
      result = 'getUnit: invalid input type - input is not a string';
      return { isValid: false, error: 'Input is not a string' };
    }

    //extract the unit from the input
    let numParse = this.numFinder(input);

    if (numParse) {
      //extract after the number
      result = input.substring(numParse.length).trim();
    } else {
      result = input.trim();
    }

    //use unitchecker to check the unit
    let validation = this.unitChecker(result);
    if (!validation.isValid) {
      // Don't return validation.error, return undefined for invalid units
      return undefined;
    }

    return validation.unit;
  };
  //#endregion

  //#region unitChecker
  this.unitChecker = function(unit) {
    let result;

    //handle undefined, null, or empty
    if (unit === undefined || unit === null || unit === '') {
      result = 'getUnit: invalid unit - input is undefined, null, or empty';
      return { isValid: false, error: 'Unit is undefined, null, or empty' };
    }
    //make sure input is a string
    if (typeof unit !== 'string') {
      result = `getUnit: Invalid input type - expected string, got ${typeof unit}`;
      return { isValid: false, error: `Invalid input type - expected string, got ${typeof unit}` };
    }

    let trimmedUnit = unit.trim();
    if (trimmedUnit === '') {
      result = 'unitChecker: invalid unit - input is an empty string';
      return { isValid: false, error: 'Unit is an empty string' };
    }

    //make sure unit is a valid unit
    if (trimmedUnit && /[^a-zA-Z]/.test(trimmedUnit)) {
      result = `unitChecker: Invalid unit: "${trimmedUnit}" contains non-letter characters or double fraction`;
      return { isValid: false, error: `Invalid unit: "${trimmedUnit}" contains non-letter characters or double fraction` };
    }

    //make sure now that unit is not just number
    if (/^\d+$/.test(trimmedUnit)) {
      result = `getUnit: Invalid unit: "${trimmedUnit}" is only numbers`;
      return { isValid: false, error: `Invalid unit: "${trimmedUnit}" is only numbers` };
    }

    // Add this check for valid units
    const validUnits = ['gal', 'l', 'L', 'lbs', 'kg', 'mi', 'km'];
    if (!validUnits.includes(trimmedUnit.toLowerCase())) {
      result = `unitChecker: Invalid unit: "${trimmedUnit}" is not a recognized unit`;
      return { isValid: false, error: `Invalid unit: "${trimmedUnit}" is not a recognized unit` };
    }

    // Unit is valid
    return { isValid: true, unit: trimmedUnit, error: null };
  };
  //#endregion

  //#region getReturnUnit
  this.getReturnUnit = function(initUnit) {
    let result;

    //handle errors
    let validation = this.unitChecker(initUnit);
    if (!validation.isValid) {
      result = validation.error;
      return undefined;
    }
    
    //get the unit from the input
    let unit = validation.unit.toLowerCase();

    //map the unit to the return unit
    if (unit === 'gal') {
      result = 'L';
    } else if (unit === 'l') {
      result = 'gal'; 
    } else if (unit === 'lbs') {
      result = 'kg';
    } else if (unit === 'kg') {
      result = 'lbs';
    } else if (unit === 'mi') {
      result = 'km';
    } else if (unit === 'km') {
      result = 'mi';
    } else {
      result = undefined;
    }

    return result;
  };
  //#endregion

  //#region spellOutUnit
  this.spellOutUnit = function(unit) {
    let result;

    //handle errors
    let validation = this.unitChecker(unit);
    if (!validation.isValid) {
      result = validation.error;
      return undefined;
    }

    //convert the unit to lowercase
    let unitLower = validation.unit.toLowerCase();

    //map abr units to full names
    switch (unitLower)  {
      case 'gal':
        result = 'gallons';
        break;
      case 'l':
        result = 'liters';
        break;
      case 'L':
        result = 'liters';
        break;
      case 'lbs':
        result = 'pounds';
        break;
      case 'kg':
        result = 'kilograms';
        break;
      case 'mi':
        result = 'miles';
        break;
      case 'km':
        result = 'kilometers';
        break;
      default:
        result = 'invalid unit';
    }
    return result;
  };
  //#endregion

  //#region convert
  this.convert = function(initNum, initUnit) {
    // Validate inputs
    if (initNum === undefined || initNum === null) {
      return undefined;
    }
    
    let validation = this.unitChecker(initUnit);
    if (!validation.isValid) {
      return undefined;
    }

    //unit conversion vals
    const galToL = 3.78541;
    const lbsToKg = 0.453592;
    const miToKm = 1.60934;
    let result;

    //use the units to identify the conversion
    let unit = validation.unit.toLowerCase();
    //then pull in the input val and do maths
    switch (unit) {
      case 'gal':
        result = initNum * galToL;
        break;
      case 'l':
        result = initNum / galToL;
        break;
      case 'lbs':
        result = initNum * lbsToKg;
        break;
      case 'kg':
        result = initNum / lbsToKg;
        break;
      case 'mi':
        result = initNum * miToKm;
        break;
      case 'km':
        result = initNum / miToKm;
        break;
      default:
        return undefined;
    };
    
    return parseFloat(result.toFixed(5));
  };
  //#endregion

  //#region Final Format getString
  this.getString = function(initNum, initUnit, returnNum, returnUnit) {

    // Validate inputs
    if (initNum === undefined || initNum === null) {
      return undefined;
    }
    
    let validation = this.unitChecker(initUnit);
    if (!validation.isValid) {
      return undefined;
    } 

    let initUnitSpelled = this.spellOutUnit(initUnit);
    let returnUnitSpelled = this.spellOutUnit(returnUnit);

    if (initUnitSpelled === undefined || returnUnitSpelled === undefined) {
      return undefined;
    }

    //initNum + initUnit + returnNum + returnUnit 
    let result = `${initNum} ${initUnitSpelled} converts to ${returnNum} ${returnUnitSpelled}`;
    
    return result;
  };
  //#endregion

  //#region getInitUnit WRAPPER
  this.getInitUnit = function(unit) {
    return this.getUnit(unit);
  };
  //#endregion
}

module.exports = ConvertHandler;