#include <iostream>
#include <ctime>

int main(){
    int choice ;
    std::cout<<"Menu : \n" ;
    std::cout<<"Enter 1 to play \n ";
    std::cout<<"Enter 2 to exit \n " ;
    std::cin>>choice ;
    int score ;
    if(choice==2){
        return 0 ;
    }else if(choice!=1){
        std::cout<<"Invalid Choice\n ";
    }else{
        while(1){
            std::string value ;
            std::cout<<"Enter R for Rock\n ";
            std::cout<<"Enter P for Paper\n";
            std::cout<<"Enter S for Sissors\n";
            std::cout<<"Enter any other character to Exit\n";
            std::cin>>value;
            
            if(value != 'R' && value != 'r' && value != 'P' && value != 'p' && 
               value != 'S' && value != 's') {
                return 0;
                }


            int randc = (rand()%3)+1 ;

            switch(randc){
                case 1 :{ if(value =='R'|| value =="r"){
                        std::cout<<"Draw";
                    }else if(value =="P" || value =="p"){
                        std:cout<<"You Lost";
                    }else{
                        std:cout<<"You Won";
                        score++ ;
                    }
                }
                case 2 :{ if(value =='R'|| value =="r"){
                        std::cout<<"You Won";
                    }else if(value =="P" || value =="p"){
                        std:cout<<"Draw";
                    }else{
                        std:cout<<"You Lost";
                        score++ ;
                    }
                }
                case 3 :{ if(value =='R'|| value =="r"){
                        std::cout<<"You Lost";
                    }else if(value =="P" || value =="p"){
                        std:cout<<"You Won";
                    }else{
                        std:cout<<"Draw";
                        score++ ;
                    }
                }

            }
            
        }       
    }



}