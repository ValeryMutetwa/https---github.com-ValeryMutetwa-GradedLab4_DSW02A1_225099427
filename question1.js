
/**set both my variables */
let actual_rows=document.getElementById('actual');
let expected_rows= document.getElementById('expected');
let result= document.getElementById('result');

/**say what must happen once my button is clcked*/
let comparison = document.getElementById('compare-btn').addEventListener('click',function(){

    /**get what is in my actual rowas and what is in my expected rows */
    let actual_text=actual_rows.value;
    let expected_text=expected_rows.value;

    /**split the text into lines so i can compare line by line  */
    let actual_lines=actual_text.split('\n');
    let expected_lines=expected_text.split('\n');


    /**compare each lineusing a loop
     * so from 0 till the length of the line
     */
    for (let i = 0 ;i<actual_lines.length; i++){
        if(actual_lines[i]!==expected_lines[i]){ 
            window.alert = 'these lines are different';
        }
        else{
             window.alert= 'these lines are the same';
        }
        
        }
    
}
/**set what my clear button should do once clciked */
document.getElementById('clear-btn').addEventListener('click',function(){
    result.innerHTML='';

}));

        
             
    

    