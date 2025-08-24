//toolbox before build
const chai = require('chai');
//nickname for buddy to call
let assert = chai.assert;
//file to test engine
const ConvertHandler = require('../controllers/convertHandler.js');
//the car to test the engine
let convertHandler = new ConvertHandler();
//organize experiments or drawers like - screwdriver vs socket wrench
suite('Unit Tests', function(){

    //test 1
    test('convertHandler should correctly read a whole number input', () => {
        //what to test
        let input = '10';
        //what to expect
        let expected = 10;
        //what to do
        let actual = convertHandler.getNum(input);
        //what to assert
        assert.equal(actual, expected);
    });

    //test 2
    test('dev num input', () => {
        //WHAT TO TEST
        let input = '.2567';
        //WHAT TO EXPECT
        let expected = .2567;
        //WHAT TO DO
        let actual = convertHandler.getNum(input);
        //WHAT TO ASSERT
        assert.equal(actual, expected);
    });

    //test 3
    test('fractional input', () => {
        //WHAT TO TEST
        let input = '87/99';
        //WHAT TO EXPECT
        let expected = 87/99;
        //WHAT TO DO
        let actual = convertHandler.getNum(input);
        //WHAT TO ASSERT
        assert.closeTo(actual, expected, 0.00001);
    });

    //test 4
    test('fractional input expect decimal', () => {
        //WHAT TO TEST
        let input = '1/2.5';
        //WHAT TO EXPECT
        let expected = 1/2.5;
        //WHAT TO DO
        let actual = convertHandler.getNum(input);
        //WHAT TO ASSERT
        assert.equal(actual, expected);    
    });

    //test 5
    test('err on double fraction', () => {
        //WHAT TO TEST
        let input = '5/6/7';
        //WHAT TO EXPECT
        let expected = undefined;
        //WHAT TO DO
        let actual = convertHandler.getNum(input);
        //WHAT TO ASSERT
        assert.equal(actual, expected);    
    });

    //test 6
    test('def to num 1 if no num input', () => {
        //WHAT TO TEST
        let input = 'gal';
        //WHAT TO EXPECT
        let expected = 1;
        //WHAT TO DO
        let actual = convertHandler.getNum(input);
        //WHAT TO ASSERT
        assert.equal(actual, expected);    
    });

    //test 7
    test('read val input units', () => {
        //WHAT TO TEST
        let input = 'km';
        //WHAT TO EXPECT
        let expected = 'km';
        //WHAT TO DO
        let actual = convertHandler.getUnit(input);
        //WHAT TO ASSERT
        assert.equal(actual, expected);    
    });

    //test 8
    test('err for inval input unit', () => {
        //WHAT TO TEST
        let input = 'asdf';
        //WHAT TO EXPECT
        let expected = undefined;
        //WHAT TO DO
        let actual = convertHandler.getUnit(input);
        //WHAT TO ASSERT
        assert.equal(actual, expected);    
    });

    //test 9
    test('correct return unit', () => {
        //WHAT TO TEST
        let input = 'gal';
        //WHAT TO EXPECT
        let expected = 'L';
        //WHAT TO DO
        let actual = convertHandler.getReturnUnit(input);
        //WHAT TO ASSERT
        assert.equal(actual, expected);    
    });

    //test 10
    test('correct return unit spelled out', () => {
        //WHAT TO TEST
        let input = 'lbs';
        //WHAT TO EXPECT
        let expected = 'pounds';
        //WHAT TO DO
        let actual = convertHandler.spellOutUnit(input);
        //WHAT TO ASSERT
        assert.equal(actual, expected);    
    });

   //test 11
   test('correct return unit', () => {
        //WHAT TO TEST
        let input = 'L';
        //WHAT TO EXPECT
        let expected = 'gal';
        //WHAT TO DO
        let actual = convertHandler.getReturnUnit(input);
        //WHAT TO ASSERT
        assert.equal(actual, expected);    
    });

    //test 12
    test('correct return unit', () => {
        //WHAT TO TEST
        let input = 'kg';
        //WHAT TO EXPECT
        let expected = 'lbs';
        //WHAT TO DO
        let actual = convertHandler.getReturnUnit(input);
        //WHAT TO ASSERT
        assert.equal(actual, expected);    
    });

    //test 13
    test('correct return unit', () => {
        //WHAT TO TEST
        let input = 'km';
        //WHAT TO EXPECT
        let expected = 'mi';
        //WHAT TO DO
        let actual = convertHandler.getReturnUnit(input);
        //WHAT TO ASSERT
        assert.equal(actual, expected);    
    });

    //test 14
    test('correct return unit', () => {
        //WHAT TO TEST
        let input = 'mi';
        //WHAT TO EXPECT
        let expected = 'km';
        //WHAT TO DO
        let actual = convertHandler.getReturnUnit(input);
        //WHAT TO ASSERT
        assert.equal(actual, expected);    
    }); 

    //test 15
    test('correct return unit', () => {
        //WHAT TO TEST
        let input = 'lbs';
        //WHAT TO EXPECT
        let expected = 'kg';
        //WHAT TO DO
        let actual = convertHandler.getReturnUnit(input);
        //WHAT TO ASSERT
        assert.equal(actual, expected);    
    });

    //test 16
    test('calculate gal to L', () => {
        //WHAT TO TEST
        let input = 1;
        let unit = 'gal';
        //WHAT TO EXPECT
        let expected = 3.78541; // 1 gal = 3.78541 L
        //WHAT TO DO
        let actual = convertHandler.convert(input, unit);
        //WHAT TO ASSERT
        assert.equal(actual, expected);    
    });
});