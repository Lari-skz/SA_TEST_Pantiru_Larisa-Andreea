1\. Ce este Git și care este diferența între Git și GitHub?



Git is a software (created by Linus Trovald in 2005 for Linux Kernel) used for code version control, it allows us to work on a project (with more people) and add changes or try to add new features, without ruining the previous code (it keeps a history of all the versions of our project), and by working all at the same time on different branches without having conflicts.



2\. Ce este un repository (repo) în Git?



A repo is the document in which the project is stored with all the history of modifications.



3\. Ce înseamnă un commit și ce informații conține?



A commit is the comand where you move the changes to the code from the staging area to the working directory, basically when you use commit all the changes are updated in the file.



4\. Care este diferența între working directory, staging area și repository?



Working Directory is where the changes are being stored, staging area is preparing to store the changes and repository has a history of the changes that have been made.



5\. Ce este un branch și de ce sunt utile branch-urile?



A branch is like a paralel universe of our main one, when you want to add a new feature to your project without ruining everything else you create a branch and when you think you're finished you can merge the branches so that you're left with a main branch with the feature implemented.



6\. Cum creezi un branch nou?



You can use "git branch feature-name" in the branch for which you want to add a new feature.



7\. Cum te muți pe un alt branch?



Use "git checkout feature-name" to move to that branch and start working on it, or "git checkout -b feature-name" to do both of the things mentioned earlier.



8\. Cum îmbini un branch în altul?



We checkout to the branch which we want to merge with "feature-name" for example (git checkout main) and we type the command "git merge feature-name".



9\. Ce este un merge conflict și cum îl rezolvi?



Merge conflict is when you change a line in let's say feature-name branch that also exists in the main branch or any other branch that you want to merge with the feature-name branch. In order to solve it I think you have to choose which version of that line to keep. 



10\. Ce este .gitignore și cum îl configurezi?



.gitignore is the command we use when we want git to ignore all the 
{ 
RIGHT ANSWER SHOULD BE SOMETHIK LIKE THIS :
>>>>> 
git ignore is used to avoid commit large files like node modules , logs from localhost , or to avoid commiting sensitive data like api keys , password , environment variables 
>>>>>>>
}

-------------------
| WELL DONE: 9/10  |
-------------------

