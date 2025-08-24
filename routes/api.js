'use strict';

const expect = require('chai').expect;
const ConvertHandler = require('../controllers/convertHandler.js');

module.exports = function (app) {
  
  let convertHandler = new ConvertHandler();

  app.route("/api/convert")
    .get((req, res) => {
      let input = req.query.input;

      if (!input) {
        return res.json({error: 'No Input'});
      }

      let initNum = convertHandler.numFinder(input);
      let numParsed = convertHandler.getNum(input);
      let initUnit = convertHandler.getUnit(input);
      let returnUnit = convertHandler.getReturnUnit(initUnit);
      let initUnitSpelled = convertHandler.spellOutUnit(initUnit);
      let returnUnitSpelled = convertHandler.spellOutUnit(returnUnit);

      let returnNum = convertHandler.convert(numParsed, initUnit);
      let string = convertHandler.getString(numParsed, initUnit, returnNum, returnUnit);

      //return findings for debugging
      res.json({
        initNum,
        //numParsed,
        initUnit,
        //initUnitSpelled,
        returnNum, 
        returnUnit,
        //returnUnitSpelled,
        string,
      });
    });
};