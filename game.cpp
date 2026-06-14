#include <iostream>
#include <ctime>

int main(){
    int choice ;
    std::cout<<"Menu : \n" ;
    std::cout<<"Enter 1 to play \n ";
    std::cout<<"Enter 2 to exit \n " ;
    std::cin>>choice ;
    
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
            
            if(value != 'R' ||'r' || 'P' || 'p' || 'S' || 's'){
            return 0 ;
            }

            int randc = (rand()%3)+1 ;

            switch(randc){
                case 1 : if 
            }
            
        }       
    }



}