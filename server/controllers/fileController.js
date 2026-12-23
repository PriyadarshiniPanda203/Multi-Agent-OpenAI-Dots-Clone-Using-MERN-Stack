// List all files and reports for the current user 
export async function listFiles(req ,res){
  const filter = {userId: req.user._id};
  if(req.query ?.format && req.query.format !=="all") filter.format =
  String(req.query.format).toLowerCase()
}

//Download and preview a saved file by ID
export async function downloadlistFile(req ,res){

}

// Delete a saved file by ID 
export async function deleteFile(req ,res){

}