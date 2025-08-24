const chaiHttp = require('chai-http');
const chai = require('chai');
let assert = chai.assert;
const server = require('../server');

chai.use(chaiHttp);

suite('Functional Tests', function() {

    //test 1
    test('conv val input : GET request to /api/convert', (done) => {
        // 1. Make HTTP request to your API
        chai.request(server)
            .get('/api/convert')
            .query({input: '10L'})
            .end((err, res) => {
                assert.equal(res.status, 200);
            // 2. Check the response

                assert.property(res.body, 'initNum');
                assert.property(res.body, 'initUnit');
                assert.property(res.body, 'returnNum');
                assert.property(res.body, 'returnUnit');
                assert.property(res.body, 'string');

                assert.equal(res.body.initNum, 10);
                assert.equal(res.body.initUnit, 'L');
                assert.equal(res.body.returnNum, 2.64172);
                assert.equal(res.body.returnUnit, 'gal');
                assert.equal(res.body.string, '10 liters converts to 2.64172 gallons');
            // 3. Call done() to finish the test 

                done();
            });
    });

    //test 2
    test('conv inval input : GET request to /api/convert', (done) => {
        // 1. Make HTTP request to your API
        chai.request(server)
            .get('/api/convert')
            .query({input: '32g'})
            .end((err, res) => {
                assert.equal(res.status, 200);
                // 2. Check the response
                assert.property(res.body, 'initNum');
                assert.equal(res.body.error, undefined);
                assert.equal(res.body.string, undefined);
                assert.equal(res.body.initNum, 32);
                assert.equal(res.body.initUnit, undefined);
                assert.equal(res.body.returnNum, undefined);
                assert.equal(res.body.returnUnit, undefined);

                // 3. Call done() to finish the test
                done();
            });
            
    });

    //test 3
    test('conv inval num input : GET request to /api/convert', (done) => {
        // 1. Make HTTP request to your API
        chai.request(server)
            .get('/api/convert')
            .query({input: '3/7.2/4kg'})
            .end((err, res) => {
                assert.equal(res.status, 200);
                // 2. Check the response
                assert.property(res.body, 'initNum');
                assert.equal(res.body.error, undefined);
                assert.equal(res.body.string, undefined);
                assert.equal(res.body.initNum, '3/7.2');
                assert.equal(res.body.initUnit, undefined);
                assert.equal(res.body.returnNum, undefined);
                assert.equal(res.body.returnUnit, undefined);

                // 3. Call done() to finish the test
                done();
            });
            
    });

    //test 4
    test('conv inval num && unit input : GET request to /api/convert', (done) => {
        // 1. Make HTTP request to your API
        chai.request(server)
            .get('/api/convert')
            .query({input: '3/7.2/4kilomegagram'})
            .end((err, res) => {
                assert.equal(res.status, 200);
                // 2. Check the response
                assert.property(res.body, 'initNum');
                assert.equal(res.body.error, undefined);
                assert.equal(res.body.string, undefined);
                assert.equal(res.body.initNum, '3/7.2');
                assert.equal(res.body.initUnit, undefined);
                assert.equal(res.body.returnNum, undefined);
                assert.equal(res.body.returnUnit, undefined);

                // 3. Call done() to finish the test
                done();
            });
            
    });

    //test 5
    test('conv no num input : GET request to /api/convert', (done) => {
        // 1. Make HTTP request to your API
        chai.request(server)
            .get('/api/convert')
            .query({input: 'mi'})
            .end((err, res) => {
                assert.equal(res.status, 200);
                // 2. Check the response
                assert.property(res.body, 'initUnit');
                assert.equal(res.body.error, undefined);
                assert.equal(res.body.string, '1 miles converts to 1.60934 kilometers');
                assert.equal(res.body.initNum, undefined);
                assert.equal(res.body.initUnit, 'mi');
                assert.equal(res.body.returnNum, 1.60934);
                assert.equal(res.body.returnUnit, 'km');

                // 3. Call done() to finish the test
                done();
            });
            
    });
});
