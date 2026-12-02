function validation(){

var name = document.getElementById("name").value;

var valid_name_regex =/^[a-zA-Z]+$/

var age = document.getElementById("age").value;

var  valid_age_regex = /^[0-9]+$/;

if (name.match(valid_name_regex)&& age.match(valid_age_regex))
{   
    return true

}else if(!(name.match(valid_name_regex))){
document.getElementById("name_error").style.visibility="visible"
document.getElementById("name").style.borderBlockColor="red"
return false

}

else if(!(age.match(valid_age_regex)))
{
document.getElementById("name_error").style.visibility="visible"
document.getElementById("age").style.borderBlockColor="red"
return false
}
}
