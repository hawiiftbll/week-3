function checkInput()
{
    var userName = document.getElementById("userName").value;
    var partySize = document.getElementById("partySize").value;
    var date = document.getElementById("date").value;
    var code = document.getElementById("PW").value;
    var email = document.getElementById("email").value;
    var zip = document.getElementById("zip").value;
    var first = document.getElementById("first").value;
    var last= document.getElementById("last").value;
    var both = first + last; // this appends first and last into one variable
    var len1 = first.length;
    var len2 = last.length;
    var lenT = len1 + len2;
/*rules for input 
name greater than 2 in length and less than 20
number greater than 1
pw greater than 4
*/
  if (userName.length < 20 && userName.length > 2 )
  {
    document.getElementById("results").innerHTML = "Accepted";
  }
  if (lenT.length > 20 )
  {
    document.getElementById("results").innerhtml = "Try Again";
  }
  console.log(userName.length);
  console.log(both);
  console.log(len1);
  console.log(len2);
  console.log(lenT);
  console.log(zip.length);
  document.getElementById("firstLast").innerHTML = first + " " + last;
    if (zip.length >5)
  {
    document.getElementById("zipC").innerhtml ="Too many #";
  }
    if (zip.length <5 )
  {
    document.getElementById("zipC").innerhtml = "Not enough #";
  }
}