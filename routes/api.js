'use strict';
const { ObjectId } = require('mongodb');

module.exports = function (app, myDataBase) {

  app.route('/api/issues/apitest')
    
    .post(function (req, res){ // #testForm
      let issue = req.body;
      console.log('Submit issue: ' + JSON.stringify(issue))

      if (!issue.issue_title || !issue.issue_text || !issue.created_by) {
        return res.json({ error: 'required field(s) missing' })
      }

      myDataBase.insertOne(
        { 
          assigned_to: issue.assigned_to || '',
          status_text: issue.status_text || '',
          open: true,
          issue_title: issue.issue_title,
          issue_text: issue.issue_text, 
          created_by: issue.created_by,
          created_on: new Date(),
          updated_on: new Date()
        }, 
        (err, doc) => {
      
          if (err) {
            return res.redirect('/');
          } else {
            res.json(doc.ops[0]);
          }
        }
      )
      
    })
    
    .put(function (req, res){ // #testForm2
      let issue = req.body;
      console.log('Update issue: ' + JSON.stringify(issue))
    
     if (!issue._id) {
        return res.json({ error: 'missing _id' })
      }

      let update = {};
      if (issue.issue_title !== undefined && issue.issue_title !== "") {
        update.issue_title = issue.issue_title;
      }

      if (issue.issue_text !== undefined && issue.issue_text !== "") {
        update.issue_text = issue.issue_text;
      }

      if (issue.created_by !== undefined && issue.created_by !== "") {
        update.created_by = issue.created_by;
      }

      if (issue.assigned_to !== undefined && issue.assigned_to !== "") {
        update.assigned_to = issue.assigned_to;
      }

      if (issue.status_text !== undefined && issue.status_text !== "") {
        update.status_text = issue.status_text;
      }

      if (issue.open !== undefined) {
        update.open = issue.open;
      }
      if (issue.open === "false") update.open = false;
      if (issue.open === "true") update.open = true;
      if (issue.open === false) update.open = false;
      if (issue.open === true) update.open = true;

      console.log("update list: " + JSON.stringify(update))
      if (Object.keys(update).length === 0) {
        let data = { error: 'no update field(s) sent', '_id': issue._id };
        console.log(data);
        return res.json(data);
      }

      update.updated_on = new Date();

      myDataBase.findOneAndUpdate(
        { _id: new ObjectId(issue._id) },
        { $set: update },
        { new: true },
        (err, doc) => {

          let data;
          if (err || !doc.value) {
            data = { error: "could not update", '_id': issue._id }
          } else {
            data = { result: "successfully updated", '_id': issue._id }
          }
          console.log(data);
          res.json(data);

        }
      );

    })
    
    .delete(function (req, res){ // #testForm3
      let issue = req.body;
      console.log('Delete issue: ' + JSON.stringify(issue))

      if (!issue._id) {
        return res.json({ error: 'missing _id' })
      }

      myDataBase.findOneAndDelete({ _id: new ObjectId(issue._id) }, (err, doc) => {

        let data;
        if (err || !doc.value) {
          data = { error: "could not delete", '_id': issue._id }
        } else {
          data = { result: "successfully deleted", '_id': issue._id }
        }
        res.json(data);

      });
    });  

  app.route('/api/issues/:project')
  
    .get(function (req, res) {
      let project = req.params.project;
      console.log(`GET ${project} project`);

      let query = {};

      query.project = project;

      for (let field in req.query) {
        query[field] = req.query[field];

        if (field === "_id") {
          query[field] = new ObjectId(query[field]);
        }

        if (query[field] === "true") query[field] = true;
        if (query[field] === "false") query[field] = false;
      }

      console.log("GET query:", query);

      myDataBase.find(query).toArray((err, doc) => {
        if (err) {
          console.log('Err:', err);
          return res.json({ error: "could not get issues" });
        }

        res.json(doc);
      });
    })
    
    .post(function (req, res){ 
      let project = req.params.project;
      let issue = req.body;
      console.log(`Submit ${project} issue: ` + JSON.stringify(issue))

      if (!issue.issue_title || !issue.issue_text || !issue.created_by) {
        return res.json({ error: 'required field(s) missing' })
      }

      myDataBase.insertOne(
        {
          project: project, 
          assigned_to: issue.assigned_to || '',
          status_text: issue.status_text || '',
          open: true,
          issue_title: issue.issue_title,
          issue_text: issue.issue_text, 
          created_by: issue.created_by,
          created_on: new Date(),
          updated_on: new Date()
        }, 
        (err, doc) => {
          if (err) {
            return res.redirect('/');
          }
          res.json(doc.ops[0]);
          console.log('Inserted:', doc.ops[0]);
        }
      )
      
    })
    
    .put(function (req, res){ 
      let project = req.params.project;
      let issue = req.body;
      console.log(`Update ${project} issue: ` + JSON.stringify(issue))

      if (!issue._id) {
        return res.json({ error: 'missing _id' })
      }

      let update = {};
      if (issue.issue_title !== undefined && issue.issue_title !== "") {
        update.issue_title = issue.issue_title;
      }

      if (issue.issue_text !== undefined && issue.issue_text !== "") {
        update.issue_text = issue.issue_text;
      }

      if (issue.created_by !== undefined && issue.created_by !== "") {
        update.created_by = issue.created_by;
      }

      if (issue.assigned_to !== undefined && issue.assigned_to !== "") {
        update.assigned_to = issue.assigned_to;
      }

      if (issue.status_text !== undefined && issue.status_text !== "") {
        update.status_text = issue.status_text;
      }

      if (issue.open !== undefined) {
        update.open = issue.open;
      }
      if (issue.open === "false") update.open = false;
      if (issue.open === "true") update.open = true;
      if (issue.open === false) update.open = false;
      if (issue.open === true) update.open = true;

      console.log("update list: " + JSON.stringify(update))
      if (Object.keys(update).length === 0) {
        let data = { error: 'no update field(s) sent', '_id': issue._id };
        console.log(data);
        return res.json(data);
      }

      update.updated_on = new Date();

      myDataBase.findOneAndUpdate(
        { _id: new ObjectId(issue._id) },
        { 
          $set: update
        },
        { new: true },
        (err, doc) => {

          let data;
          if (err || !doc.value) {
            data = { error: "could not update", '_id': issue._id }
          } else {
            data = { result: "successfully updated", '_id': issue._id }
          }
          console.log(data);
          res.json(data);
          
        }
      );
    })
    
    .delete(function (req, res){
      let project = req.params.project;
      let issue = req.body;
      console.log(`Delete ${project} issue: ` + JSON.stringify(issue))

      if (!issue._id) {
        return res.json({ error: 'missing _id' })
      }

      myDataBase.findOneAndDelete({ _id: new ObjectId(issue._id), project: project }, (err, doc) => {

        let data;
        if (err || !doc.value) {
          data = { error: "could not delete", '_id': issue._id }
        } else {
          data = { result: "successfully deleted", '_id': issue._id }
        }
        console.log(data);
        res.json(data);

      });
    });

};
