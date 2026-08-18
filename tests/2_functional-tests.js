const chaiHttp = require('chai-http');
const chai = require('chai');
const assert = chai.assert;
const server = require('../server');

chai.use(chaiHttp);

suite('Functional Tests', function() {
    this.timeout(5000);
    let issueId;
    let invalidId = "6a84e99f5c455800134c3416";

    // #1
    test('Create an issue with every field: POST request to /api/issues/Tea', function (done) {
      chai
        .request(server)
        .keepOpen()
        .post('/api/issues/Tea')
        .send({
            issue_title: 'image cover button',
            issue_text: 'image frame cover button and user can`t press the button',
            created_by: 'Chef',
            assigned_to: 'roder',
            status_text: 'In progress'
        })
        .end(function (err, res) {
            assert.equal(res.status, 200);
            assert.equal(res.body.issue_title, 'image cover button');
            assert.equal(res.body.issue_text, 'image frame cover button and user can`t press the button');
            assert.equal(res.body.created_by, 'Chef');
            assert.equal(res.body.assigned_to, 'roder');
            assert.equal(res.body.status_text, 'In progress');
            assert.isTrue(res.body.open);
            assert.isNotNull(res.body._id);
            assert.isNotNull(res.body.created_on);
            assert.isNotNull(res.body.updated_on);

            issueId = res.body._id;
            done();
        });
    });
    // #2
    test('Create an issue with only required fields: POST request to /api/issues/Tea', function (done) {
      chai
        .request(server)
        .keepOpen()
        .post('/api/issues/Tea')
        .send({
            issue_title: 'image cover button',
            issue_text: 'image frame cover button and user can`t press the button',
            created_by: 'Chef',
        })
        .end(function (err, res) {
            assert.equal(res.status, 200);
            assert.equal(res.body.issue_title, 'image cover button');
            assert.equal(res.body.issue_text, 'image frame cover button and user can`t press the button');
            assert.equal(res.body.created_by, 'Chef');
            assert.equal(res.body.assigned_to, '');
            assert.equal(res.body.status_text, '');
            assert.isTrue(res.body.open);
            assert.isNotNull(res.body._id);
            assert.isNotNull(res.body.created_on);
            assert.isNotNull(res.body.updated_on);
            done();
        });
    });
    // #3
    test('Create an issue with missing required fields: POST request to /api/issues/Tea', function (done) {
      chai
        .request(server)
        .keepOpen()
        .post('/api/issues/Tea')
        .send({
            issue_title: 'image cover button',
        })
        .end(function (err, res) {
            assert.equal(res.status, 200);
            assert.equal(res.body.error, 'required field(s) missing');
            assert.isUndefined(res.body._id);
            done();
        });
    });
    // #4
    test('View issues on a project: GET request to /api/issues/Tea', function (done) {
      chai
        .request(server)
        .keepOpen()
        .get('/api/issues/Tea')
        .end(function (err, res) {
            assert.equal(res.status, 200);
            assert.isArray(res.body);
            assert.isAtLeast(res.body.length, 1);

            res.body.forEach(function(issue) {
                assert.isObject(issue);
                assert.property(issue, '_id');
                assert.property(issue, 'issue_title');
                assert.property(issue, 'issue_text');
                assert.property(issue, 'created_on');
                assert.property(issue, 'updated_on');
                assert.property(issue, 'created_by');
                assert.property(issue, 'assigned_to');
                assert.property(issue, 'open');
                assert.property(issue, 'status_text');
            });
            done();
        });
    });
    // #5
    test('View issues on a project with one filter: GET request to /api/issues/Tea', function (done) {
      chai
        .request(server)
        .keepOpen()
        .get('/api/issues/Tea?open=true')
        .end(function (err, res) {
            assert.equal(res.status, 200);
            assert.isArray(res.body);
            assert.isAtLeast(res.body.length, 1);

            res.body.forEach(function(issue) {
                assert.isObject(issue);
                assert.property(issue, '_id');
                assert.property(issue, 'issue_title');
                assert.property(issue, 'issue_text');
                assert.property(issue, 'created_on');
                assert.property(issue, 'updated_on');
                assert.property(issue, 'created_by');
                assert.property(issue, 'assigned_to');
                assert.property(issue, 'open');
                assert.isTrue(issue.open);
                assert.property(issue, 'status_text');
            });
            done();
        });
    });
    // #6
    test('View issues on a project with multiple filters: GET request to /api/issues/Tea', function (done) {
      chai
        .request(server)
        .keepOpen()
        .get('/api/issues/Tea?open=true&created_by=Chef')
        .end(function (err, res) {
            assert.equal(res.status, 200);
            assert.isArray(res.body);
            assert.isAtLeast(res.body.length, 1);

            res.body.forEach(function(issue) {
                assert.isObject(issue);
                assert.property(issue, '_id');
                assert.property(issue, 'issue_title');
                assert.property(issue, 'issue_text');
                assert.property(issue, 'created_on');
                assert.property(issue, 'updated_on');
                assert.property(issue, 'created_by');
                assert.equal(issue.created_by, 'Chef');
                assert.property(issue, 'assigned_to');
                assert.property(issue, 'open');
                assert.isTrue(issue.open);
                assert.property(issue, 'status_text');
            });
            done();
        });
    });
    // #7
    test('Update one field on an issue: PUT request to /api/issues/Tea', function (done) {
      chai
        .request(server)
        .keepOpen()
        .put('/api/issues/Tea')
        .send({
            _id: issueId,
            issue_text: 'The button is covered by the image frame and user can`t press the button'
        }) 
        .end(function (err, res) {
            assert.equal(res.status, 200);
            assert.equal(res.body.result, 'successfully updated');
            assert.equal(res.body._id, issueId);
            done();
        });
    });
    // #8
    test('Update multiple fields on an issue: PUT request to /api/issues/Tea', function (done) {
      chai
        .request(server)
        .keepOpen()
        .put('/api/issues/Tea')
        .send({
            _id: issueId,
            issue_title: 'The button is covered by the image',
            assigned_to: 'bober'
        }) 
        .end(function (err, res) {
            assert.equal(res.status, 200);
            assert.equal(res.body.result, 'successfully updated');
            assert.equal(res.body._id, issueId);
            done();
        });
    });
    // #9
    test('Update an issue with missing _id: PUT request to /api/issues/Tea', function (done) {
      chai
        .request(server)
        .keepOpen()
        .put('/api/issues/Tea')
        .send({
            issue_title: 'The button is covered by the image',
            assigned_to: 'bober'
        }) 
        .end(function (err, res) {
            assert.equal(res.status, 200);
            assert.equal(res.body.error, 'missing _id');
            assert.isUndefined(res.body._id);
            done();
        });
    });
    // #10
    test('Update an issue with no fields to update: PUT request to /api/issues/Tea', function (done) {
      chai
        .request(server)
        .keepOpen()
        .put('/api/issues/Tea')
        .send({
            _id: issueId
        }) 
        .end(function (err, res) {
            assert.equal(res.status, 200);
            assert.equal(res.body.error, 'no update field(s) sent');
            assert.equal(res.body._id, issueId);
            done();
        });
    });
    // #11
    test('Update an issue with an invalid _id: PUT request to /api/issues/Tea', function (done) {
      chai
        .request(server)
        .keepOpen()
        .put('/api/issues/Tea')
        .send({
            _id: invalidId,
            assigned_to: 'bober'
        }) 
        .end(function (err, res) {
            assert.equal(res.status, 200);
            assert.equal(res.body.error, 'could not update');
            assert.equal(res.body._id, invalidId);
            done();
        });
    });
    // #12
    test('Delete an issue: DELETE request to /api/issues/Tea', function (done) {
      chai
        .request(server)
        .keepOpen()
        .delete('/api/issues/Tea')
        .send({
            _id: issueId
        }) 
        .end(function (err, res) {
            assert.equal(res.status, 200);
            assert.equal(res.body.result, 'successfully deleted');
            assert.equal(res.body._id, issueId);
            done();
        });
    });
    // #13
    test('Delete an issue with an invalid _id: DELETE request to /api/issues/Tea', function (done) {
      chai
        .request(server)
        .keepOpen()
        .delete('/api/issues/Tea')
        .send({
            _id: invalidId
        }) 
        .end(function (err, res) {
            assert.equal(res.status, 200);
            assert.equal(res.body.error, 'could not delete');
            assert.equal(res.body._id, invalidId);
            done();
        });
    });
    // #14
    test('Delete an issue with missing _id: DELETE request to /api/issues/Tea', function (done) {
      chai
        .request(server)
        .keepOpen()
        .delete('/api/issues/Tea')
        .send({}) 
        .end(function (err, res) {
            assert.equal(res.status, 200);
            assert.equal(res.body.error, 'missing _id');
            done();
        });
    });
});
