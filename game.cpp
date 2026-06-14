#include <iostream>
#include <ctime>
#include <cstdlib>

int main(){
    int choice ;
    std::cout<<"Menu : \n" ;
    std::cout<<"Enter 1 to play \n ";
    std::cout<<"Enter 2 to exit \n " ;
    std::cin>>choice ;
    int score =0 ;  
    if(choice==2){
        return 0 ;
    }else if(choice!=1){
        std::cout<<"Invalid Choice\n ";
    }else{
        while(1){
            srand(time(0));
            std::string value ;
            std::cout<<"Enter R for Rock\n ";
            std::cout<<"Enter P for Paper\n";
            std::cout<<"Enter S for Sissors\n";
            std::cout<<"Enter any other character to Exit\n";
            std::cin>>value;
            
            if(value != 'R' && value != 'r' &&
                 value != 'P' && value != 'p' && 
               value != 'S' && value != 's') {
                return 0;
                }


            int randc = (rand()%3)+1 ;

            switch(randc){
                case 1 :{ if(value =='R'|| value =="r"){
                        std::cout<<"Draw\n";
                    }else if(value =="P" || value =="p"){
                        std::cout<<"You Lost\n";
                    }else{
                        std::cout<<"You Won\n";
                        score++ ;
                    }
                    std::cout<<"Score :" <<score<<"\n";
                    break ;
                }
                case 2 :{ if(value =='R'|| value =="r"){
                        std::cout<<"You Won\n";
                        score++;
                    }else if(value =="P" || value =="p"){
                        std::cout<<"Draw\n";
                    }else{
                        std::cout<<"You Lost\n" ;
                    }
                    std::cout<<"Score :" <<score<<"\n";
                    break ;
                }
                case 3 :{ if(value =='R'|| value =="r"){
                        std::cout<<"You Lost\n";
                    }else if(value =="P" || value =="p"){
                        std::cout<<"You Won\n";
                    }else{
                        std::cout<<"Draw\n";
                        score++ ;
                    }
                    std::cout<<"Score :" <<score<<"\n";
                    break ;
                }

            }
            
        }       
    }

    return 0 ;

}